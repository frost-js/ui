import { expect, test } from '#test';

test.describe('BaseComponent', () => {
    test.beforeEach(async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<div class="alert" id="alert1"></div>');
        });
    });

    test('defers form synchronization and skips cancelled resets and disposed instances', async ({ page }) => {
        const values = await page.evaluate(async () => {
            const component = UI.Alert.init($.findOne('#alert1'));
            const calls = [];
            const accepted = new Event('reset');
            const cancelled = new Event('reset', { cancelable: true });
            component.afterFormReset(accepted, () => calls.push('reset'));
            component.afterFormReset(cancelled, () => calls.push('cancelled'));
            cancelled.preventDefault();
            calls.push('listener');
            await new Promise((resolve) => window.setTimeout(resolve, 0));
            component.afterFormReset(accepted, () => calls.push('disposed'));
            component.dispose();
            await new Promise((resolve) => window.setTimeout(resolve, 0));
            return calls;
        });

        expect(values).toEqual(['listener', 'reset']);
    });

    test('follows the current form through reassignment, attachment and disposal', async ({ page }) => {
        const calls = await page.evaluate(() => {
            const form = document.createElement('form');
            form.id = 'first';
            const input = form.appendChild(document.createElement('input'));
            const instance = UI.Alert.init(input);
            const seen = [];
            instance.listenFormReset((event) => seen.push(event.target.id));
            form.reset();
            document.body.append(form);
            form.reset();
            const second = document.body.appendChild(document.createElement('form'));
            second.id = 'second';
            input.setAttribute('form', 'second');
            form.reset();
            second.reset();
            instance.dispose();
            second.reset();
            return seen;
        });

        expect(calls).toEqual(['first', 'first', 'second']);
    });

    test('observes each reset once when the form moves into and out of a shadow root', async ({ page }) => {
        const calls = await page.evaluate(() => {
            const host = document.body.appendChild(document.createElement('div'));
            const root = host.attachShadow({ mode: 'open' });
            const form = document.body.appendChild(document.createElement('form'));
            const instance = UI.Alert.init(form.appendChild(document.createElement('input')));
            const seen = [];
            instance.listenFormReset(() => seen.push(form.getRootNode() === root));
            form.reset();
            root.append(form);
            form.reset();
            document.body.append(form);
            form.reset();
            instance.dispose();
            root.append(form);
            form.reset();
            return seen;
        });
        expect(calls).toEqual([false, true, false]);
    });

    test('observes resets inside a shadow root', async ({ page }) => {
        const calls = await page.evaluate(() => {
            const root = document.body.attachShadow({ mode: 'open' });
            const form = root.appendChild(document.createElement('form'));
            const instance = UI.Alert.init(form.appendChild(document.createElement('input')));
            let count = 0;
            instance.listenFormReset(() => count++);
            form.reset();
            instance.dispose();
            form.reset();
            return count;
        });

        expect(calls).toBe(1);
    });

    test.describe('getInstance', () => {
        test('looks up the current instance without creating or replacing it', async ({ page }) => {
            const state = await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const before = UI.Alert.getInstance(node);
                const alert = UI.Alert.init(node);
                const found = UI.Alert.getInstance(node) === alert && UI.Alert.init(node) === alert;
                const other = UI.Button.getInstance(node);
                alert.dispose();
                const after = UI.Alert.getInstance(node);
                const replacement = UI.Alert.init(node);
                return { before, found, other, after, replaced: replacement !== alert };
            });
            expect(state).toEqual({ before: null, found: true, other: null, after: null, replaced: true });
        });

        test('ignores invalid targets and component data copied from another node', async ({ page }) => {
            const state = await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const alert = UI.Alert.init(node);
                const copy = document.createElement('div');
                $.cloneData(node, copy);
                $(copy).alert('dispose');
                return {
                    invalid: [null, document, '#alert1', '['].map((value) => UI.Alert.getInstance(value)),
                    copy: UI.Alert.getInstance(copy),
                    original: UI.Alert.getInstance(node) === alert,
                };
            });
            expect(state).toEqual({ invalid: [null, null, null, null], copy: null, original: true });
        });

        test('disposing an older instance preserves a replacement on the same node', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const first = new UI.Alert(node);
                const second = new UI.Alert(node);
                first.dispose();
                return UI.Alert.getInstance(node) === second;
            })).toBe(true);
        });
    });

    test.describe('#init', () => {
        test('exposes the component node', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const alert = UI.Alert.init(node);
                return alert.node === node;
            })).toBe(true);
        });

        test('exposes frozen merged options', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const toast = UI.Toast.init(node, { autohide: false });
                return {
                    autohide: toast.options.autohide,
                    frozen: Object.isFrozen(toast.options),
                };
            })).toEqual({
                autohide: false,
                frozen: true,
            });
        });

        test('resolves only UI attributes between defaults and explicit options', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                $.setAttribute(node, {
                    'data-ui-autohide': 'false',
                    'data-my-autohide': 'true',
                });
                const toast = UI.Toast.init(node);
                const fromDataset = toast.options.autohide;
                toast.dispose();

                return {
                    fromDataset,
                    explicit: UI.Toast.init(node, { autohide: true }).options.autohide,
                };
            })).toEqual({ fromDataset: false, explicit: true });
        });

        test('replaces arrays while merging nested objects in precedence order', async ({ page }) => {
            expect(await page.evaluate(() => {
                class Component extends UI.BaseComponent {
                    static defaults = {
                        items: ['default', 'extra'],
                        settings: { enabled: true, items: [1, 2], label: 'default' },
                    };
                }
                UI.initComponent('testOptions', Component);

                const node = $.findOne('#alert1');
                $.setAttribute(node, {
                    'data-ui-items': '["attribute"]',
                    'data-ui-settings': '{"items":[3],"label":"attribute"}',
                });
                const fromDataset = new Component(node);
                const datasetOptions = fromDataset.options;
                fromDataset.dispose();
                const explicit = new Component(node, { items: [], settings: { items: [], label: 'explicit' } });

                return { dataset: datasetOptions, explicit: explicit.options };
            })).toEqual({
                dataset: { items: ['attribute'], settings: { enabled: true, items: [3], label: 'attribute' } },
                explicit: { items: [], settings: { enabled: true, items: [], label: 'explicit' } },
            });
        });

        test('copies option arrays and objects without changing callbacks or DOM references', async ({ page }) => {
            expect(await page.evaluate(() => {
                class Component extends UI.BaseComponent {
                    static defaults = { items: [{ values: [1, 2] }], settings: { enabled: true } };
                }
                UI.initComponent('testOptions', Component);

                const node = $.findOne('#alert1');
                const callback = () => {};
                const supplied = Object.freeze({
                    items: Object.freeze([Object.freeze({ values: Object.freeze([3]) })]),
                    settings: Object.freeze({ label: 'caller' }),
                    callback,
                    container: node,
                });
                const component = new Component(node, supplied);
                component.options.items[0].values.push(4);
                component.options.settings.label = 'instance';
                const second = new Component($.create('div'));
                second.options.items[0].values.push(5);

                return {
                    supplied: { items: supplied.items, settings: supplied.settings },
                    defaults: Component.defaults,
                    items: component.options.items,
                    settings: component.options.settings,
                    callback: component.options.callback === callback,
                    container: component.options.container === node,
                };
            })).toEqual({
                supplied: { items: [{ values: [3] }], settings: { label: 'caller' } },
                defaults: { items: [{ values: [1, 2] }], settings: { enabled: true } },
                items: [{ values: [3, 4] }],
                settings: { enabled: true, label: 'instance' },
                callback: true,
                container: true,
            });
        });

        test('rejects non-element arguments without disturbing an existing instance', async ({ page }) => {
            const state = await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const instance = UI.Alert.init(node);
                const html = $.getHtml(document.body);
                const errors = [];

                for (const [name, argument] of [
                    ['null', null],
                    ['undefined', undefined],
                    ['selector', '#alert1'],
                    ['malformed selector', '['],
                    ['array', [node]],
                    ['QuerySet', $('#alert1')],
                    ['document', document],
                    ['text node', document.createTextNode('text')],
                ]) {
                    for (const [method, init] of [
                        ['constructor', (node) => new UI.Alert(node)],
                        ['init', (node) => UI.Alert.init(node)],
                    ]) {
                        let message = null;

                        try {
                            init(argument);
                        } catch (error) {
                            message = `${error.name}: ${error.message}`;
                        }

                        errors.push({ name, method, message });
                    }
                }

                return {
                    errors,
                    unchanged: $.getHtml(document.body) === html &&
                        $.getData(node, UI.Alert.DATA_KEY) === instance,
                };
            });

            for (const { name, method, message } of state.errors) {
                expect(message, `${name} (${method})`).toBe('TypeError: Component must be created on an element.');
            }
            expect(state.unchanged).toBe(true);
        });

        test.describe('failed initialization', () => {
            test('cleans up listeners registered before a constructor fails', async ({ page }) => {
                const events = await page.evaluate(() => {
                    const events = [];
                    $.addEvent(document, 'owned.ui.test', () => events.push('consumer'));

                    class Component extends UI.BaseComponent {
                        constructor(node) {
                            super(node);
                            try {
                                this.listen(document, 'owned.ui.test', () => events.push('component'), { capture: true });
                                throw new Error('Cannot initialize component');
                            } catch (error) {
                                this.dispose();
                                throw error;
                            }
                        }
                    }
                    UI.initComponent('testListeners', Component);

                    let message;
                    try {
                        Component.init($.findOne('#alert1'));
                    } catch (error) {
                        message = error.message;
                    }
                    $.triggerEvent(document, 'owned.ui.test');
                    return { events, message, registered: $.hasData('#alert1', 'testListeners') };
                });

                expect(events).toEqual({ events: ['consumer'], message: 'Cannot initialize component', registered: false });
            });
        });
    });

    test.describe('#dispose', () => {
        test('clears the node and options when disposed', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const alert = UI.Alert.init(node);
                alert.dispose();
                return {
                    node: alert.node,
                    options: alert.options,
                };
            })).toEqual({
                node: null,
                options: null,
            });
        });

        test('clears the node and options when removed', async ({ page }) => {
            expect(await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const alert = UI.Alert.init(node);
                $.remove(node);
                return {
                    node: alert.node,
                    options: alert.options,
                };
            })).toEqual({
                node: null,
                options: null,
            });
        });

        for (const target of ['element', 'form', 'document', 'window']) {
            test(`preserves other instances and consumers using the same callback on ${target}`, async ({ page }) => {
                const counts = await page.evaluate((target) => {
                    const node = $.findOne('#alert1');
                    const form = $.create('form');
                    $.append(document.body, form);
                    const shared = { element: node, form, document, window }[target];
                    let calls = 0;
                    const callback = () => calls++;
                    $.addEvent(shared, 'owned.ui.test', callback);
                    const first = UI.Alert.init(node);
                    const second = UI.Alert.init($.create('div'));
                    first.listen(shared, 'owned.ui.test', callback);
                    second.listen(shared, 'owned.ui.test', callback);
                    $.addEvent(shared, 'owned.ui.test', callback);

                    const counts = [];
                    for (const dispose of [() => {}, () => first.dispose(), () => second.dispose(), () => second.dispose()]) {
                        dispose();
                        calls = 0;
                        $.triggerEvent(shared, 'owned.ui.test');
                        counts.push(calls);
                    }
                    return counts;
                }, target);

                expect(counts).toEqual([4, 3, 2, 2]);
            });
        }

        test('ignores new registrations and repeated disposal after reinitialization', async ({ page }) => {
            const events = await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const first = UI.Alert.init(node);
                first.dispose();
                const events = [];
                const second = UI.Alert.init(node);
                second.listen(node, 'owned.ui.test', () => events.push('second'));
                first.listen(node, 'owned.ui.test', () => events.push('first'));
                first.dispose();
                $.triggerEvent(node, 'owned.ui.test');
                return { events, registered: $.getData(node, 'alert') === second };
            });

            expect(events).toEqual({ events: ['second'], registered: true });
        });
    });

    test.describe('#listen', () => {
        test('supports delegated capture handlers and return-false cancellation', async ({ page }) => {
            const state = await page.evaluate(() => {
                const node = $.findOne('#alert1');
                const button = $.create('button', { text: 'Action' });
                $.append(node, button);
                const instance = UI.Alert.init(node);
                const options = { capture: true, delegate: 'button' };
                const events = [];

                instance.listen(node, 'click.ui.test', (event) => {
                    events.push({
                        delegated: event.currentTarget === button,
                        container: event.delegateTarget === node,
                        capture: event.eventPhase === Event.CAPTURING_PHASE,
                    });
                    return false;
                }, options);

                const accepted = $.triggerOne(button, 'click.ui.test');
                options.capture = false;
                options.delegate = '.other';
                instance.dispose();
                const acceptedAfterDisposal = $.triggerOne(button, 'click.ui.test');

                return { events, accepted, acceptedAfterDisposal };
            });

            expect(state).toEqual({
                events: [{ delegated: true, container: true, capture: true }],
                accepted: false,
                acceptedAfterDisposal: true,
            });
        });

        test('resolves selectors when registering and cleans up the original target', async ({ page }) => {
            const events = await page.evaluate(() => {
                const instance = UI.Alert.init($.findOne('#alert1'));
                const original = $.create('button', { attributes: { id: 'target' } });
                $.append(document.body, original);
                const events = [];
                const callback = (event) => events.push(event.target.id);
                instance.listen('#target', 'click.ui.test', callback);
                $.triggerEvent(original, 'click.ui.test');
                $.setAttribute(original, { id: 'old-target' });

                const replacement = $.create('button', { attributes: { id: 'target' } });
                $.append(document.body, replacement);
                $.addEvent(replacement, 'click.ui.test', callback);

                instance.dispose();
                $.triggerEvent([original, replacement], 'click.ui.test');
                return events;
            });

            expect(events).toEqual(['target', 'target']);
        });
    });
});
