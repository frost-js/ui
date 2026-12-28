import { expect, test } from '#test';
import { advanceClock } from '../setup/browser.js';
import { expectStyles } from '../support/assertions/styles.js';

test('ranks local matches with one normalization per item and one for the query', async ({ page }) => {
    const result = await page.evaluate(() => {
        let count = 0;
        const tracked = (text) => ({
            toString() {
                count++;
                return text;
            },
        });
        const items = ['unrelated', 'préfix', 'Éclair', 'Echo'].map((value) => ({ value, text: tracked(value) }));
        const matches = UI.menuSearch.search(items, tracked('é')).map((item) => item.value);
        return { matches, count };
    });
    expect(result).toEqual({ matches: ['Echo', 'Éclair', 'préfix', 'unrelated'], count: 5 });
});

test('positions a full-width menu with the default placement and partial settings', async ({ page }) => {
    const result = await page.evaluate(() => {
        const reference = document.body.appendChild(document.createElement('div'));
        reference.style.cssText = 'position:absolute;left:100px;top:200px;width:120px;height:40px';
        const menu = document.body.appendChild(document.createElement('div'));
        menu.style.cssText = 'position:absolute;height:50px';
        let updated = false;
        const popper = UI.createMenuPopper(menu, reference, {
            data: ['irrelevant'],
            fullWidth: true,
            beforeUpdate() {
                updated = true;
            },
        });
        const { top, width } = menu.getBoundingClientRect();
        const leaked = 'data' in popper.options;
        popper.dispose();
        return { top, width, updated, leaked };
    });

    expect(result).toEqual({ top: 240, width: 120, updated: true, leaked: false });
});

test('settles a cancelled run when its provider never responds', async ({ page }) => {
    const delivered = await page.evaluate(async () => {
        const request = new UI.ProviderRequest();
        const values = [];
        const pending = request.run(() => new Promise(() => {}), (value) => values.push(value));
        request.cancel();
        await pending;
        return values;
    });
    expect(delivered).toEqual([]);
});

test('aborts stale providers and observes rejecting cancellation hooks', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const request = new UI.ProviderRequest();
        const delivered = [];
        const signals = [];
        let calls = 0;
        const start = (signal) => {
            signals.push(signal);
            return {
                async cancel() {
                    calls++;
                    throw new Error('Cleanup failed');
                },
            };
        };
        const old = request.run(start, () => delivered.push('first'));
        const current = request.run(start, () => delivered.push('second'));
        request.cancel();
        await Promise.all([old, current]);
        await new Promise((resolve) => setTimeout(resolve, 0));

        return { calls, delivered, aborted: signals.map((signal) => signal.aborted) };
    });
    expect(result).toEqual({ calls: 2, delivered: [], aborted: [true, true] });
});

test('keeps the request started synchronously by an abort listener', async ({ page }) => {
    const values = await page.evaluate(async () => {
        const request = new UI.ProviderRequest();
        const results = [];
        const receive = (value) => results.push(value);
        const original = request.run((signal) => {
            signal.addEventListener('abort', () => request.run(() => 'newer', receive));
            return 'original';
        }, receive);
        await request.run(() => 'superseded', receive);
        await original;
        return results;
    });

    expect(values).toEqual(['newer']);
});

test('keeps provider and rendering failures separate', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const request = new UI.ProviderRequest();
        const messages = [];
        await request.run(() => Promise.reject(new Error('provider')), (value, signal, error) => {
            messages.push(error.message);
        });
        await request.run(() => 'value', () => {
            throw new Error('render');
        }).catch((error) => messages.push(error.message));
        return messages;
    });

    expect(result).toEqual(['provider', 'render']);
});

test.describe('initComponent', () => {
    test('disposes only initialized elements, including on repeated calls', async ({ page }) => {
        const result = await page.evaluate(() => {
            const created = [];
            class Control extends UI.BaseComponent {
                constructor(node) {
                    super(node);
                    created.push(node.id);
                }
            }
            UI.initComponent('control', Control);
            const nodes = ['first', 'second', 'third'].map((id) => $.create('div', { attributes: { id } }));
            const second = Control.init(nodes[1]);
            const third = Control.init(nodes[2]);
            $(nodes).control('dispose');
            $(nodes).control('dispose');
            return { created, disposed: [second.node, third.node], remaining: nodes.map((node) => Control.getInstance(node)) };
        });
        expect(result).toEqual({ created: ['second', 'third'], disposed: [null, null], remaining: [null, null, null] });
    });

    test('still initializes controls for ordinary method calls', async ({ page }) => {
        const state = await page.evaluate(() => {
            const nodes = [document.createElement('button'), document.createElement('button')];
            $(nodes).button('toggle');
            return nodes.map((node) => UI.Button.getInstance(node)?.node === node && $.hasClass(node, 'active'));
        });
        expect(state).toEqual([true, true]);
    });

    test('defines the query method as non-enumerable', async ({ page }) => {
        expect(await page.evaluate(() => {
            class TestComponent {}

            UI.initComponent('testComponent', TestComponent);

            const descriptor = Object.getOwnPropertyDescriptor(
                $.QuerySet.prototype,
                'testComponent',
            );

            delete $.QuerySet.prototype.testComponent;

            return descriptor.enumerable;
        })).toBe(false);
    });
});

test.describe('getDataset', () => {
    test('normalizes UI attributes and excludes other namespaces and prefix lookalikes', async ({ page }) => {
        expect(await page.evaluate(() => {
            const node = $.create('div', {
                attributes: {
                    'data-ui-duration': '0',
                    'data-ui-enabled': 'false',
                    'data-ui-length': '[2]',
                    'data-my-duration': '999',
                    'data-my-enabled': 'true',
                    'data-ui': 'metadata',
                    'data-uicolor': 'red',
                    'data-id': 'customer',
                },
            });

            return UI.getDataset(node);
        })).toEqual({ duration: 0, enabled: false, length: [2] });
    });
});

test.describe('getTouchPositions', () => {
    test('returns the page position of each active touch', async ({ page }) => {
        expect(await page.evaluate(() => UI.getTouchPositions({
            touches: [
                { pageX: 12, pageY: 34 },
                { pageX: 56, pageY: 78 },
            ],
        }))).toEqual([
            { x: 12, y: 34 },
            { x: 56, y: 78 },
        ]);
    });
});

test.describe('lockStyles', () => {
    test('restores earlier properties when a later lock fails', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<div id="target" style="overflow-x: scroll !important; overflow-y: auto;"></div>');
        });

        const held = await page.evaluateHandle(() => $.setStyleLock('#target', 'overflow-y', 'clip'));

        await expect(page.evaluate(() => UI.lockStyles('#target', {
            'overflow-x': 'hidden',
            'overflow-y': 'hidden',
        }))).rejects.toThrow('CSS property "overflow-y" is already locked.');

        await expectStyles(page, [
            {
                selectors: ['#target'],
                styles: {
                    overflowX: 'scroll',
                    overflowY: 'clip',
                },
            },
        ]);
        expect(await page.locator('#target').evaluate((node) => node.style.getPropertyPriority('overflow-x'))).toBe('important');

        await held.evaluate((release) => release());

        const release = await page.evaluateHandle(() => UI.lockStyles('#target', {
            'overflow-x': 'hidden',
            'overflow-y': 'hidden',
        }));

        await expectStyles(page, [
            {
                selectors: ['#target'],
                styles: {
                    overflowX: 'hidden',
                    overflowY: 'hidden',
                },
            },
        ]);

        await release.evaluate((release) => release());
        await release.evaluate((release) => release());

        await expectStyles(page, [
            {
                selectors: ['#target'],
                styles: {
                    overflowX: 'scroll',
                    overflowY: 'auto',
                },
            },
        ]);
        expect(await page.locator('#target').evaluate((node) => node.style.getPropertyPriority('overflow-x'))).toBe('important');
    });
});

test.describe('lockStylesCounterFactory', () => {
    test('rolls back a failed acquisition without releasing another holder', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body,
                '<div id="first" style="overflow-x: scroll !important;"></div>' +
                '<div id="second" style="overflow-x: auto;"></div>',
            );
        });

        const locker = await page.evaluateHandle(() => UI.lockStylesCounterFactory());
        const held = await locker.evaluateHandle((lock) => lock('#first', { 'overflow-x': 'hidden' }));

        await expect(locker.evaluate((lock) => lock('#first, #second', (node) => {
            if (node.id === 'second') {
                throw new Error('Cannot resolve styles');
            }
            return { 'overflow-x': 'clip' };
        }))).rejects.toThrow('Cannot resolve styles');

        await expectStyles(page, [
            {
                selectors: ['#first'],
                styles: { overflowX: 'hidden' },
            },
            {
                selectors: ['#second'],
                styles: { overflowX: 'auto' },
            },
        ]);

        await held.evaluate((release) => release());

        await expectStyles(page, [
            {
                selectors: ['#first'],
                styles: { overflowX: 'scroll' },
            },
        ]);

        const release = await locker.evaluateHandle((lock) => lock('#first, #second', { 'overflow-x': 'clip' }));

        await expectStyles(page, [
            {
                selectors: ['#first', '#second'],
                styles: { overflowX: 'clip' },
            },
        ]);

        await release.evaluate((release) => release());
        await release.evaluate((release) => release());

        await expectStyles(page, [
            {
                selectors: ['#first'],
                styles: { overflowX: 'scroll' },
            },
            {
                selectors: ['#second'],
                styles: { overflowX: 'auto' },
            },
        ]);
        expect(await page.locator('#first').evaluate((node) => node.style.getPropertyPriority('overflow-x'))).toBe('important');
    });
});

test.describe('waitForTransition', () => {
    test.use({ mockClock: true });

    test('returns completed results with the node and additional data', async ({ page }) => {
        expect(await page.evaluate(async () => {
            const node = $.create('div');
            const transition = Object.create(CSSTransition.prototype);

            Object.defineProperties(transition, {
                effect: {
                    value: {
                        getComputedTiming: () => ({ endTime: 1000 }),
                    },
                },
                finished: { value: Promise.resolve() },
                transitionProperty: { value: 'opacity' },
            });
            node.getAnimations = () => [transition];

            const result = await UI.waitForTransition(node, ['opacity'], { value: 'test' });

            return {
                completed: result.completed,
                node: result.node === node,
                value: result.value,
            };
        })).toEqual({
            completed: true,
            node: true,
            value: 'test',
        });
    });

    test('reports canceled transitions as incomplete', async ({ page }) => {
        expect(await page.evaluate(async () => {
            const node = $.create('div');
            const transition = Object.create(CSSTransition.prototype);

            Object.defineProperties(transition, {
                effect: {
                    value: {
                        getComputedTiming: () => ({ endTime: 1000 }),
                    },
                },
                finished: { value: Promise.reject(new DOMException('Canceled', 'AbortError')) },
                transitionProperty: { value: 'opacity' },
            });
            node.getAnimations = () => [transition];

            return (await UI.waitForTransition(node, ['opacity'])).completed;
        })).toBe(false);
    });

    test('falls back after the transition timing when the finished promise stalls', async ({ page }) => {
        await page.evaluate(() => {
            const node = $.create('div');
            const transition = Object.create(CSSTransition.prototype);

            Object.defineProperties(transition, {
                effect: {
                    value: {
                        getComputedTiming: () => ({ endTime: 20 }),
                    },
                },
                finished: { value: new Promise(() => {}) },
                transitionProperty: { value: 'opacity' },
            });
            node.getAnimations = () => [transition];

            window.transitionResult = null;
            UI.waitForTransition(node, ['opacity']).then((result) => {
                window.transitionResult = result;
            });
        });
        await advanceClock(page, 20);

        expect(await page.evaluate(() => window.transitionResult)).toBeNull();

        await advanceClock(page, 50);

        expect(await page.evaluate(() => window.transitionResult.completed)).toBe(false);
    });

    test('falls back for stalled zero-duration transitions with reduced motion', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });

        expect(await page.evaluate(() => {
            const styleNode = $.create('div', { class: 'fade' });
            $.append(document.body, styleNode);

            const node = $.create('div');
            const transition = Object.create(CSSTransition.prototype);

            Object.defineProperties(transition, {
                effect: {
                    value: {
                        getComputedTiming: () => ({ endTime: 0 }),
                    },
                },
                finished: { value: new Promise(() => {}) },
                transitionProperty: { value: 'opacity' },
            });
            node.getAnimations = () => [transition];

            window.transitionResult = null;
            UI.waitForTransition(node, ['opacity']).then((result) => {
                window.transitionResult = result;
            });

            return {
                duration: $.css(styleNode, 'transitionDuration'),
                reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
            };
        })).toEqual({
            duration: '0s',
            reducedMotion: true,
        });

        await advanceClock(page, 50);

        expect(await page.evaluate(() => window.transitionResult.completed)).toBe(false);
    });
});
