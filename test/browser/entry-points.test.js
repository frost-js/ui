import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { expect, test } from '#test';

// test/ has its own package.json. Resolve self-references from the UI package.
const root = new URL('../../', import.meta.url);
const uiPackage = createRequire(new URL('package.json', root));
const resolve = (specifier) => pathToFileURL(uiPackage.resolve(specifier)).href.replace(root.href, '/');

test.beforeEach(async ({ page }) => {
    await page.goto('/modules');
});

test('a modal import registers its dependency and shares instances with the package root', async ({ page }) => {
    const result = await page.evaluate(async ({ modal, ui }) => {
        const { default: $ } = await import('@fr0st/query');
        const { default: Modal } = await import(modal);
        const methods = $.QuerySet.prototype;
        const isolated = typeof methods.focustrap === 'function' && !methods.dropdown && !methods.tooltip;
        const node = document.createElement('div');
        node.className = 'modal';
        document.body.append(node);
        const instance = $(node).modal();
        const suite = await import(ui);
        const shared = suite.Modal === Modal && suite.Modal.getInstance(node) === instance;
        instance.dispose();
        return { isolated, shared };
    }, { modal: resolve('@fr0st/ui/modal'), ui: resolve('@fr0st/ui') });

    expect(result).toEqual({ isolated: true, shared: true });
});

test('individual classes match the root exports and data handlers run once', async ({ page }) => {
    const entries = {
        Alert: 'alert',
        BaseComponent: 'base-component',
        Button: 'button',
        Carousel: 'carousel',
        Collapse: 'collapse',
        Dropdown: 'dropdown',
        FocusTrap: 'focus-trap',
        Modal: 'modal',
        Offcanvas: 'offcanvas',
        Popover: 'popover',
        Popper: 'popper',
        ProviderRequest: 'provider-request',
        Tab: 'tab',
        Toast: 'toast',
        Tooltip: 'tooltip',
    };
    const result = await page.evaluate(async ({ ui, classes, enhancements }) => {
        const suite = await import(ui);
        const mismatched = [];
        for (const [name, url] of classes) {
            if ((await import(url)).default !== suite[name]) {
                mismatched.push(name);
            }
        }
        for (const url of enhancements) {
            await import(url);
        }

        const button = document.body.appendChild(document.createElement('button'));
        button.dataset.uiToggle = 'button';
        button.click();
        return { mismatched, pressed: button.getAttribute('aria-pressed') };
    }, {
        ui: resolve('@fr0st/ui'),
        classes: Object.entries(entries).map(([name, path]) => [name, resolve(`@fr0st/ui/${path}`)]),
        enhancements: ['clipboard', 'ripple', 'text-expand'].map((path) => resolve(`@fr0st/ui/${path}`)),
    });

    expect(result).toEqual({ mismatched: [], pressed: 'true' });
});
