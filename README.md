# Frost UI

[![CI](https://github.com/frost-js/ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/frost-js/ui/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/frost-js/ui/branch/main/graph/badge.svg)](https://codecov.io/gh/frost-js/ui)
[![npm version](https://img.shields.io/npm/v/%40fr0st%2Fui?style=flat-square)](https://www.npmjs.com/package/@fr0st/ui)
[![npm downloads](https://img.shields.io/npm/dm/%40fr0st%2Fui?style=flat-square)](https://www.npmjs.com/package/@fr0st/ui)
[![JS gzip size](https://img.badgesize.io/frost-js/ui/main/dist/frost-ui.min.js?compression=gzip&label=JS%20gzip%20size&style=flat-square)](https://github.com/frost-js/ui/blob/main/dist/frost-ui.min.js)
[![CSS gzip size](https://img.badgesize.io/frost-js/ui/main/dist/frost-ui.min.css?compression=gzip&label=CSS%20gzip%20size&style=flat-square)](https://github.com/frost-js/ui/blob/main/dist/frost-ui.min.css)
[![license](https://img.shields.io/github/license/frost-js/ui?style=flat-square)](./LICENSE)

Customizable JavaScript UI framework with responsive components, utilities, and opinionated Sass styling.

## Highlights

- Responsive containers, grid layout, gutters, and utility classes
- Styled content, forms, navigation, feedback, and overlay components
- Declarative `data-ui-*` APIs alongside programmatic component classes
- Modals, offcanvas panels, dropdowns, carousels, tabs, toasts, tooltips, popovers, and more
- Keyboard navigation, focus trapping, scroll handling, and dynamic popper positioning
- System-aware light and dark themes with nested scopes and runtime CSS custom properties
- Frosted overlays, ambient gradients, glass surfaces, and theme-aware elevation
- Configurable Sass variables with public functions and mixins
- Prebuilt ESM and UMD bundles, with external or bundled [`fQuery`](https://www.npmjs.com/package/@fr0st/query)
- JSDoc-powered IntelliSense

Explore [the demo](./demo/index.html) for interactive examples.

## Installation

### Browser projects / bundlers

```bash
npm i @fr0st/query @fr0st/ui
```

Frost UI's package entry point is ESM-only and requires a browser DOM. Importing UI leaves `window.$`, `window.fQuery` and `window.UI` untouched. Import `$` from `@fr0st/query` to use the registered QuerySet methods.

```js
import '@fr0st/ui/dist/frost-ui.min.css';
import { Modal } from '@fr0st/ui';
```

UI declares `@fr0st/query` as a peer dependency. Use one fQuery instance across your application, UI and its plugins so they share the same QuerySet methods and component data.

The package entry point registers the component suite, data APIs and fQuery plugins. To load an individual component and its dependencies, use its default export.

```js
import Modal from '@fr0st/ui/modal';

Modal.init(document.querySelector('#settings-modal')).show();
```

The component paths share their classes and instances with the package root. For example, importing `@fr0st/ui/modal` registers Modal and FocusTrap. A later `import { Modal } from '@fr0st/ui'` uses the same class. Keep the stylesheet import when loading individual components.

| Default export | Package path |
| --- | --- |
| Alert | `@fr0st/ui/alert` |
| BaseComponent | `@fr0st/ui/base-component` |
| Button | `@fr0st/ui/button` |
| Carousel | `@fr0st/ui/carousel` |
| Collapse | `@fr0st/ui/collapse` |
| Dropdown | `@fr0st/ui/dropdown` |
| FocusTrap | `@fr0st/ui/focus-trap` |
| Modal | `@fr0st/ui/modal` |
| Offcanvas | `@fr0st/ui/offcanvas` |
| Popover | `@fr0st/ui/popover` |
| Popper | `@fr0st/ui/popper` |
| ProviderRequest | `@fr0st/ui/provider-request` |
| Tab | `@fr0st/ui/tab` |
| Toast | `@fr0st/ui/toast` |
| Tooltip | `@fr0st/ui/tooltip` |

Clipboard, ripple and text expansion register their event handlers when imported.

```js
import '@fr0st/ui/clipboard';
import '@fr0st/ui/ripple';
import '@fr0st/ui/text-expand';
```

### Browser (ESM)

The ESM bundle imports `@fr0st/query`. fQuery also imports `@fr0st/core`, so map both dependencies when loading the bundle directly in a browser:

```html
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/@fr0st/ui@5/dist/frost-ui.min.css">
<script type="importmap">
{
    "imports": {
        "@fr0st/core": "https://cdn.jsdelivr.net/npm/@fr0st/core@5/dist/frost-core.esm.min.js",
        "@fr0st/query": "https://cdn.jsdelivr.net/npm/@fr0st/query@6/dist/fquery.esm.min.js"
    }
}
</script>
<script type="module">
    import { Modal } from 'https://cdn.jsdelivr.net/npm/@fr0st/ui@5/dist/frost-ui.esm.min.js';
</script>
```

### Browser (UMD)

Load the bundles from your own copy or a CDN:

```html
<link
    rel="stylesheet"
    href="/path/to/dist/frost-ui.min.css">
<script src="/path/to/dist/frost-ui-bundle.min.js"></script>
<!-- or -->
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/@fr0st/ui@5/dist/frost-ui.min.css">
<script src="https://cdn.jsdelivr.net/npm/@fr0st/ui@5/dist/frost-ui-bundle.min.js"></script>
<script>
    const { Modal } = globalThis.UI;
</script>
```

The all-in-one UMD bundle includes fQuery and its dependencies and exposes `globalThis.UI`, `globalThis.fQuery` and `globalThis.$`. Use `fQuery.noConflict()` to restore a previous `$`. When using `frost-ui.min.js`, load fQuery first. The separate UI script uses the existing `fQuery` and leaves `$` alone.

Use the package root and component paths together in bundled projects. The prebuilt files under `dist/` are standalone builds. Mixing one of those scripts with package imports can register duplicate handlers. Internal paths under `src/js/` may change between releases.

## Usage

Frost UI's data API handles common interactions without application JavaScript. This control toggles the targeted collapse element:

```html
<button
    class="btn btn-primary collapsed"
    type="button"
    data-ui-toggle="collapse"
    data-ui-target="#details"
    aria-controls="details"
    aria-expanded="false">
    Show details
</button>

<div class="collapse" id="details">
    <div class="card card-body mt-3">
        Content can be toggled declaratively or through the Collapse class.
    </div>
</div>
```

Components can also be created and controlled directly:

```html
<div
    class="toast fade"
    id="status-toast"
    role="status"
    aria-live="polite"
    aria-atomic="true"
    style="display: none !important;">
    <div class="toast-body">Your changes were saved.</div>
</div>
```

```js
import { Toast } from '@fr0st/ui';

const toast = Toast.init(document.querySelector('#status-toast'), {
    autohide: true,
    delay: 3000,
});

toast.show();
```

See the [`demo/`](./demo/) folder for theme-aware examples with a System, Light, and Dark switcher covering components, forms, layout, helpers, and utilities.

## What's included

| Area | Included features |
| --- | --- |
| Content | Base styles, typography, images, figures, and tables |
| Layout | Responsive containers, a configurable grid, columns, offsets, and gutters |
| Forms | Filled and outline inputs, floating labels, checks, ranges, input groups, and validation states |
| Components | Accordions, alerts, badges, breadcrumbs, buttons, cards, carousels, dropdowns, list groups, modals, navigation, navbars, offcanvas panels, pagination, placeholders, popovers, progress bars, spinners, tabs, toasts, and tooltips |
| Helpers | Clearfix, color backgrounds and links, focus rings, aspect ratios, stacks, stretched links, ambient and glass surfaces, gradient text, glow shadows, text truncation, vertical rules, and visually hidden content |
| Utilities | Colors, borders, display, flexbox, grid, spacing, sizing, positioning, overflow, shadows, text, visibility, and responsive variants |
| Enhancements | Clipboard controls, click ripples, and expanding text areas |

### JavaScript components

| Export | Purpose |
| --- | --- |
| `Alert` | Closes dismissible alerts with cancellable lifecycle events |
| `Button` | Toggles active and pressed button state |
| `Carousel` | Cycles slides with controls, indicators, keyboard input, and swipe gestures |
| `Collapse` | Shows and hides one or more vertical or horizontal regions |
| `Dropdown` | Positions menus and manages click, focus, and keyboard behavior |
| `Modal` | Manages dialogs, backdrops, focus trapping, keyboard dismissal, and document scrolling |
| `Offcanvas` | Manages edge panels, backdrops, keyboard dismissal, and document scrolling |
| `Popover` | Displays positioned, optionally sanitized rich content |
| `Tab` | Coordinates tab controls, panels, accessibility state, and keyboard navigation |
| `Toast` | Shows transient notifications with optional autohide timers |
| `Tooltip` | Displays positioned, optionally sanitized contextual labels |
| `FocusTrap` | Keeps keyboard focus inside an active region |
| `Popper` | Positions floating content relative to a reference element |
| `BaseComponent` | Provides shared initialization, options, element data, and disposal |

The package also exports helpers for component registration, target resolution, pointer positions, scroll containers, temporary style locks, scrollbar compensation, CSS transition waiting, and generated IDs.

| Style and transition helper | Purpose |
| --- | --- |
| `lockStyles(nodes, styles)` | Locks longhand or custom CSS properties and returns a release function that restores the original inline declarations |
| `lockStylesCounterFactory()` | Creates a shared locker that retains each element's initial styles until its last acquisition is released |
| `lockScrollPadding(nodes)` | Shares scrollbar compensation across overlapping components and returns a release function |
| `waitForTransition(node, properties, data)` | Waits for matching CSS transitions to settle and resolves with the supplied data, `node`, and a `completed` flag |

Style-lock release functions can be called repeatedly; only the first call releases that acquisition. Failed acquisitions roll back any locks already acquired by that call. `waitForTransition()` resolves with `completed: false` when a transition is canceled or its fallback timer expires.

## Component model

### Instances and options

Every component derives from `BaseComponent` and is associated with one element. Pass the element to `Modal.getInstance(node)` to retrieve its modal or `null` without creating one. Use `Modal.init(node, options)` when you also want to create a missing instance.

```js
import { Modal } from '@fr0st/ui';

const node = document.querySelector('#settings-modal');
const modal = Modal.init(node, {
    backdrop: 'static',
    focus: true,
    keyboard: true,
});
```

Options are combined in this order:

1. Component defaults
2. The element's `data-ui-*` attributes
3. Options passed to `init()`

Nested objects merge across these sources. Arrays replace earlier arrays, including when an empty array is supplied. Plain objects and arrays are copied so instances do not modify defaults or caller options.

For example, this element overrides the default backdrop and keyboard behavior:

```html
<div
    class="modal"
    id="settings-modal"
    data-ui-backdrop="static"
    data-ui-keyboard="false"
    tabindex="-1"
    aria-hidden="true">
    <!-- modal markup -->
</div>
```

Defaults can be adjusted before instances are initialized:

```js
import { Toast } from '@fr0st/ui';

Toast.defaults.delay = 4000;
Toast.defaults.autohide = true;
```

Each instance exposes:

- `component.node`: the associated element, or `null` after disposal
- `component.options`: the shallow-frozen resolved options, or `null` after disposal
- `component.dispose()`: remove registered state and release resources owned by the instance

Calling `init()` again for the same element returns its current instance. Dispose it before initializing that element with a new set of options. After disposal, `getInstance(node)` returns `null` until the next initialization.

### Data API

Frost UI registers delegated document handlers for controls such as:

- `data-ui-toggle="button"`
- `data-ui-toggle="collapse"`
- `data-ui-toggle="dropdown"`
- `data-ui-toggle="modal"`
- `data-ui-toggle="offcanvas"`
- `data-ui-toggle="tab"`
- `data-ui-dismiss="alert"`
- `data-ui-dismiss="modal"`
- `data-ui-dismiss="offcanvas"`
- `data-ui-dismiss="toast"`
- `data-ui-slide` and `data-ui-slide-to`

Targets are normally resolved from `data-ui-target` or `href`. Because the handlers are delegated, matching controls added after Frost UI loads work without being registered individually.

Tooltip and popover triggers are initialized explicitly so their listeners and options can be configured:

```js
import { Tooltip } from '@fr0st/ui';

for (const node of document.querySelectorAll('[data-ui-toggle="tooltip"]')) {
    Tooltip.init(node);
}
```

Ride-enabled carousels marked with `data-ui-ride="carousel"` initialize when the document is ready.

### Shared control helpers

- `menuSearch.search(items, term)` ranks strings and select options by match position and then label. Pass a control as the third argument to use its `isMatch` and `sortResults` options with the control as `this`. Controls that need to copy items or handle callback errors can supply those wrappers as the fourth argument. The default search normalizes each label once.
- `BaseComponent.hideNativeControl(hideClass)` hides the original form control, returns its original tabindex and restores its class and accessibility attributes on disposal.
- `BaseComponent.listenFormReset(callback)` handles the current owner’s reset event, including controls with a reassigned `form` attribute and forms moved into a shadow root. Read values through `afterFormReset` to respect cancellation.
- `BaseComponent.afterFormReset(event, callback)` runs after an accepted native reset and cancels pending callbacks on disposal.
- `createMenuPopper(menu, reference, options)` creates a Popper and can match the control width with `fullWidth`.
- `syncMenuFocus(node, container, toggle, open, focusClass)` updates focus styling. `restoreMenuFocus(items, value, focus)` restores an option after rendering.
- `sizeInputToContent(input)` measures text only when CSS content sizing is inactive.
- `supportsStartingStyle` reports native entry-transition support.
- `cancelResult(result)` handles synchronous and asynchronous errors from optional provider cancellation hooks.
- Use one `ProviderRequest` per independent search or lookup. `run(provider, receive)` calls the provider with an abort signal and delivers only the current result to `receive(value, signal, error)`. Receiver exceptions reject the returned promise. Call `cancel()` when scheduling a delayed replacement or disposing the control. Cancellation settles the promise returned by `run` even if the provider ignores its abort signal.

### Floating content and the top layer

Tooltip and Popover use the browser's [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) in manual mode where available. The panel stays beside its trigger in the DOM and can paint outside a clipped or scrolling ancestor. Frost UI still controls the triggers, cancelable events and exit transitions.

Set `topLayer: false` or `data-ui-top-layer="false"` to keep the panel in the local stacking context. An explicit `appendTo` always uses that container. Standalone `Popper` instances can opt in with `topLayer: true` when no `container` boundary is specified.

```js
import { Popover } from '@fr0st/ui';

Popover.init(document.querySelector('#help'), {
    title: 'Help',
    content: 'Choose the report period.',
    placement: 'bottom',
    topLayer: true,
});
```

Popper handles placement, collision detection and arrow alignment in both modes. Top-layer panels use document coordinates and skip ancestor clipping and offset calculations. Popper updates on scroll and resize. If your code moves a trigger during a layout change, call the component’s `update()` method afterward.

### fQuery plugins

Importing a component registers a method on `fQuery.QuerySet` using the component's lowercase name:

```js
import $ from '@fr0st/query';
import '@fr0st/ui';

$('.toast').toast({
    autohide: false,
});

$('.toast').toast('show');
```

Pass an options object to initialize every matched element, or pass a public method name followed by its arguments. The first component or method result is returned. Method calls initialize missing instances automatically except for `dispose`. For example, `$('.toast').toast('dispose')` skips elements with no toast instance and is safe to repeat.

Plugins are registered for alerts, buttons, carousels, collapses, dropdowns, focus traps, modals, offcanvas panels, popovers, poppers, tabs, toasts, and tooltips.

### Events and lifecycle

Interactive components emit namespaced fQuery events around state changes. Before-events can be cancelled with `preventDefault()`. Methods that start transitions return before completion; listen for the corresponding completion event to act after the transition settles. Tab hiding is immediate and emits `hidden.ui.tab` synchronously.

```js
import $ from '@fr0st/query';

$.addEvent('#settings-modal', 'show.ui.modal', (event) => {
    if (!userCanOpenSettings()) {
        event.preventDefault();
    }
});

$.addEvent('#settings-modal', 'shown.ui.modal', (_) => {
    console.log('Settings are visible');
});
```

| Components | Before event | Completion event |
| --- | --- | --- |
| Collapse, Dropdown, Modal, Offcanvas, Popover, Tab, Toast, Tooltip | `show.ui.*` | `shown.ui.*` |
| Collapse, Dropdown, Modal, Offcanvas, Popover, Tab, Toast, Tooltip | `hide.ui.*` | `hidden.ui.*` |
| Alert | `close.ui.alert` | `closed.ui.alert` |
| Carousel | `slide.ui.carousel` | `slid.ui.carousel` |

Clipboard controls emit `copied.ui.clipboard` with the completed action and copied text.

Use the documented namespace when subscribing through fQuery. A plain fQuery subscription such as `$.addEvent(node, 'shown', callback)` does not receive `shown.ui.modal`. Native `addEventListener('shown', callback)` receives the underlying event; check `event.namespace` when needed. For native input interactions, application handlers can use their own namespace, such as `input.app`, independently of the component's internal bindings.

### Disposal and interrupted transitions

Disposing a carousel, collapse, dropdown, modal, offcanvas, tab, toast, tooltip, or popover suppresses its pending transition completion events. Tooltip and popover transitions can also reverse direction; completion events from the superseded transition are skipped.

Cleanup restores temporary inline styles, including their original `!important` priority. When disposal interrupts a transition:

- Carousels keep the selected slide and synchronize its indicator.
- Collapses settle closed and update their controls' collapsed and `aria-expanded` state.
- Dropdowns synchronize `aria-expanded` with the menu's current `show` class.
- Toasts restore the original inline `display` declaration, even after repeated show/hide cycles.

Use `hide()` and wait for `hidden.ui.*` before disposing when the application needs a completed hide lifecycle.

Repeated disposal is safe and does not affect a new instance initialized on the same element. Use a new instance before calling other methods after disposal.

## Accessibility

Frost UI provides keyboard handling, focus management, and ARIA state for interactive components. Follow each component's required markup and give controls meaningful accessible names.

Applications remain responsible for labels, instructions, validation feedback, and sufficient contrast when customizing styles. Component-specific keyboard and focus behavior is described in each component's documentation.

## Styling and layout

Frost UI layouts use containers, rows, a configurable twelve-column grid, breakpoint prefixes, and spacing utilities:

```html
<main class="container py-5">
    <div class="row g-3">
        <section class="col-12 col-md-8">
            <div class="card shadow-sm">
                <div class="card-body">Main content</div>
            </div>
        </section>
        <aside class="col-12 col-md-4">
            <div class="p-3 rounded bg-body-tertiary">Sidebar</div>
        </aside>
    </div>
</main>
```

Breakpoint-prefixed classes apply from that breakpoint upwards. The default breakpoint map contains `xs`, `sm`, `md`, `lg`, `xl`, and `xxl`, and can be replaced through Sass configuration.

CSS-only components and utilities do not require Frost UI's JavaScript. Load the JavaScript when the page needs interactive behavior, event lifecycles, positioning, or accessibility state management.

### Custom Sass builds

Install Sass and create an application stylesheet when the default Frost UI build needs different colors, typography, sizing, or layout settings:

```bash
npm i -D sass
```

`src/styles.scss`

```scss
@use "@fr0st/ui/src/scss/ui" as ui with (
    $primary: #6750a4,
    $accent: #db2777,
    $secondary: #546e7a,
    $body-bg: #f8fafc,
    $body-color: #172033,
    $body-bg-dark: #111318,
    $body-color-dark: #e4e7ee,
    $font-sans-serif: ("Inter", system-ui, sans-serif),
    $border-radius: .75rem,
    $grid-size: 16
);

.app-shell {
    @include ui.media-breakpoint-up(lg) {
        max-width: 90rem;
    }
}
```

Compile the entry point with npm package resolution enabled:

```bash
npx sass --load-path=node_modules src/styles.scss dist/styles.css
```

The `ui` module applies the configured values before emitting the complete framework. It also forwards Frost UI's public variables, functions, and mixins for use by application styles. Build tools that already resolve Sass modules from npm packages do not need the explicit load path.

## Themes and RTL

Frost UI follows the user's preferred color scheme by default. Set `data-ui-theme="light"` or `data-ui-theme="dark"` on the document or an ancestor to select a theme explicitly.

Theme attributes can be applied to a document or an individual region:

```html
<html lang="en" data-ui-theme="dark">
```

```html
<nav class="navbar" data-ui-theme="dark">
    <!-- a dark themed region inside a light page -->
</nav>
```

Theme attributes can be nested. Each boundary recalculates the theme colors and overrides the inherited color scheme for its subtree.

Generated styles expose colors, typography, borders, shadows, focus rings, and component values through `--ui-*` custom properties. Override them after Frost UI for runtime theming:

```css
:root,
[data-ui-theme] {
    --ui-primary: #6750a4;
    --ui-body-bg: light-dark(#f8fafc, #111318);
    --ui-body-color: light-dark(#172033, #e4e7ee);
}

:root {
    --ui-border-radius: .5rem;
}
```

Use Sass configuration when derived colors, utility maps, breakpoints, component defaults, or generated class sets also need to change. Frost UI variables use `!default`, allowing them to be configured through the `ui` module shown in the [custom Sass build](#custom-sass-builds).

Set `dir="rtl"` on the document or a containing region for RTL layouts. Frost UI uses logical spacing and alignment utilities; component-specific direction behavior is described in each component's documentation.

## Behavior notes

- Frost UI's JavaScript requires a browser DOM or a compatible DOM environment configured through fQuery.
- The package entry point registers all component data handlers, QuerySet plugins, and the clipboard, ripple, and expanding-textarea enhancements.
- Add `text-expand` to a textarea with `input-filled` or `input-outline` for native content sizing where supported. Setting `rows` or `cols` keeps the JavaScript resize handler so the browser respects those dimensions.
- `frost-ui.js` expects a separate fQuery global; `frost-ui-bundle.js` includes it.
- Component options are resolved once, frozen, and retained until the instance is disposed.
- Calling `carousel.pause()` keeps automatic cycling paused across slide transitions and hover changes until `carousel.cycle()` resumes it.
- Accordion panels ignore show requests while another panel in the same accordion is transitioning; call `show()` again after that transition settles.
- Stacked modals use numeric computed z-index values. Modal and offcanvas scroll locks remain active until all components sharing them release their locks.
- Tooltip and popover HTML is sanitized by default when HTML content is enabled.
- Event namespaces are managed by fQuery; the underlying native event types are `show`, `shown`, `hide`, `hidden`, and so on.
- Motion styles are enabled under `prefers-reduced-motion: no-preference`, with component transition timing controlled through CSS custom properties.
- Component markup and accessibility attributes remain the application's responsibility; interactive components update the state they own.

## Browser support

The current JavaScript and CSS build targets start at Chrome 111, Edge 111, Firefox 114, Safari 16.4 and iOS Safari 16.4. JavaScript uses [Vite's `baseline-widely-available` target](https://vite.dev/guide/build.html#browser-compatibility). Browserslist specifies the matching versions for Autoprefixer. Review these versions together when upgrading Vite across the packages.

Newer features such as native popovers, content sizing and entry transitions are progressive enhancements. The build targets govern syntax and prefixing. Browser API support still requires feature checks and fallbacks. Playwright runs Chromium, Firefox and WebKit from the installed release, so it does not exercise every minimum browser version.

## Development

Install dependencies with `npm ci`, then install Playwright browsers with `npx playwright install --with-deps`.

```bash
npm test
npm run lint
npm run build
```

`npm run lint` checks JavaScript, SCSS and unused Sass variables. Run `npm run lint:sass:unused` for the unused variable check alone.

`npm test` rebuilds the bundles, then runs the Playwright suite in Chromium, Firefox, and WebKit. `npm run test:browser` runs the suite against the existing bundles, so rebuild after changing source files.

Use `this.listen(target, events, callback, options)` for handlers on the component's original element or shared targets such as a form, document, or window. `BaseComponent.dispose()` removes those registrations individually, preserving application subscriptions and other instances even when they use the same namespace or callback. The helper accepts fQuery event options, including `delegate`, `capture`, and `passive`, and resolves selectors when registering so cleanup uses the original targets.

Keep callbacks inline unless the component needs to reuse or cancel them. Use ordinary fQuery bindings on generated elements; fQuery cleans those handlers up when removing the elements, without retaining discarded controls until component disposal. Module-level shared handlers such as the popper and focus trap managers retain their own callback references.

After building, `npm run test:coverage` runs Chromium tests and writes coverage reports to `coverage/`.

The test server uses port `3001` by default. Set `PORT` to use a different port.

`npm run test:headed` and `npm run test:ui` also use the existing bundles and open headed browsers or the Playwright UI.

After building, open [`demo/index.html`](./demo/index.html) in your browser. The demo uses the local CSS and JavaScript bundles.

## License

Frost UI is released under the [MIT License](./LICENSE).
