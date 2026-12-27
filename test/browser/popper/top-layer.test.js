import { expect, test } from '#test';

test.describe('Native floating content', () => {
    test.beforeEach(async ({ page }) => {
        await page.evaluate(() => {
            document.body.innerHTML =
                '<div id="clip" style="position: absolute; top: 220px; left: 320px; width: 100px; height: 40px; overflow: hidden">' +
                '<button id="trigger" style="width: 100px; height: 40px">Open</button></div>';
        });
    });

    for (const component of ['Popover', 'Tooltip']) {
        for (const action of ['show', 'hide']) {
            test(`${component} stops when disposed during ${action}`, async ({ page }) => {
                await page.evaluate(({ component, action }) => {
                    const trigger = document.querySelector('#trigger');
                    const instance = UI[component].init(trigger, { title: 'Hello', animation: false });
                    if (action === 'hide') {
                        instance.show();
                    }
                    $.addEvent(trigger, `${action}.ui.${component.toLowerCase()}`, () => instance.dispose());
                    instance[action]();
                }, { component, action });
                await expect(page.locator('[role="tooltip"]')).toHaveCount(0);
                await expect(page.locator('#trigger')).not.toHaveAttribute('aria-describedby');
            });
        }

        for (const action of ['reattach', 'close']) {
            test(`${component} restores the top layer after ${action}`, async ({ page }) => {
                test.skip(!await page.evaluate(() => typeof HTMLElement.prototype.showPopover === 'function'));
                const result = await page.evaluate(({ component, action }) => {
                    const clip = document.querySelector('#clip');
                    const trigger = document.querySelector('#trigger');
                    const instance = UI[component].init(trigger, {
                        title: 'Restore',
                        placement: 'bottom',
                        fixed: true,
                        animation: false,
                    });
                    instance.show();
                    const panel = trigger.nextElementSibling;
                    const initial = panel.getBoundingClientRect();
                    if (action === 'reattach') {
                        clip.remove();
                        document.body.append(clip);
                        instance.update();
                    } else {
                        panel.hidePopover();
                        instance.show();
                    }
                    const rect = panel.getBoundingClientRect();
                    const open = panel.matches(':popover-open');
                    instance.dispose();
                    return { open, dx: rect.x - initial.x, dy: rect.y - initial.y, released: !panel.hasAttribute('popover') };
                }, { component, action });

                expect(result).toEqual({ open: true, dx: 0, dy: 0, released: true });
            });
        }

        test(`${component} uses a manual popover and releases the layer on disposal`, async ({ page }) => {
            const state = await page.evaluate((component) => {
                const trigger = document.querySelector('#trigger');
                const instance = UI[component].init(trigger, { title: 'Native', placement: 'bottom' });
                instance.show();
                const panel = trigger.nextElementSibling;
                const native = typeof panel.showPopover === 'function';
                const open = native && panel.matches(':popover-open');
                const manual = panel.getAttribute('popover');
                const described = trigger.getAttribute('aria-describedby') === panel.id;
                const rect = panel.getBoundingClientRect();
                const outside = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
                const visible = panel.contains(outside);
                instance.dispose();
                return {
                    native,
                    open,
                    manual,
                    described,
                    visible,
                    connected: panel.isConnected,
                    released: !panel.hasAttribute('popover'),
                    description: trigger.getAttribute('aria-describedby'),
                };
            }, component);
            expect(state.described).toBe(true);
            if (state.native) {
                expect(state.open).toBe(true);
                expect(state.manual).toBe('manual');
                if (component === 'Popover') {
                    expect(state.visible).toBe(true);
                }
            }
            expect(state.connected).toBe(false);
            expect(state.released).toBe(true);
            expect(state.description).toBeNull();
        });
    }

    test('keeps an open popover above its trigger when refreshed content grows', async ({ page }) => {
        const gaps = await page.evaluate(() => {
            const trigger = document.querySelector('#trigger');
            const instance = UI.Popover.init(trigger, {
                content: 'A',
                animation: false,
                placement: 'top',
                fixed: true,
            });
            instance.show();
            const panel = trigger.nextElementSibling;
            const gap = () => trigger.getBoundingClientRect().top - panel.getBoundingClientRect().bottom;
            const before = gap();
            trigger.dataset.uiContent = 'Longer content '.repeat(8);
            instance.refresh();
            return [before, gap()];
        });
        expect(Math.abs(gaps[1] - gaps[0])).toBeLessThanOrEqual(1);
    });

    test('preserves unrelated descriptions when hiding or disposing a panel', async ({ page }) => {
        const descriptions = await page.evaluate(async () => {
            const trigger = document.querySelector('#trigger');
            trigger.setAttribute('aria-describedby', 'hint');
            const instance = UI.Popover.init(trigger, { title: 'Info', animation: false });
            instance.show();
            const shown = trigger.getAttribute('aria-describedby');
            trigger.setAttribute('aria-describedby', `${shown} other`);
            instance.hide();
            await Promise.resolve();
            const hidden = trigger.getAttribute('aria-describedby');
            instance.show();
            instance.dispose();

            return { shown, hidden, disposed: trigger.getAttribute('aria-describedby') };
        });
        expect(descriptions.shown).toMatch(/^hint popover-/);
        expect(descriptions.hidden).toBe('hint other');
        expect(descriptions.disposed).toBe('hint other');
    });

    test('shifts at a viewport edge and recenters when space returns', async ({ page }) => {
        const positions = await page.evaluate(() => {
            const trigger = document.querySelector('#trigger');
            const panel = document.createElement('div');
            panel.style.cssText = 'width:180px;height:30px;margin:0;padding:0;border:0';
            trigger.after(panel);
            const instance = UI.Popper.init(panel, {
                reference: trigger,
                topLayer: true,
                placement: 'bottom',
                minContact: false,
            });
            const clip = document.querySelector('#clip');
            const read = () => panel.getBoundingClientRect().left;
            const initial = read();
            clip.style.left = '0px';
            instance.update();
            const shifted = read();
            clip.style.left = '320px';
            instance.update();
            return { initial, shifted, restored: read() };
        });

        expect(positions.initial).toBeCloseTo(280, 0);
        expect(positions.shifted).toBeCloseTo(0, 0);
        expect(positions.restored).toBeCloseTo(positions.initial, 0);
    });

    test('follows document scrolling while the top layer is open', async ({ page }) => {
        await page.evaluate(() => {
            document.body.style.height = '2000px';
            UI.Tooltip.init(document.querySelector('#trigger'), {
                title: 'Scrolling',
                placement: 'bottom',
                fixed: true,
                spacing: 5,
            }).show();
            window.scrollTo(0, 125);
        });
        await expect.poll(async () => (await page.locator('.tooltip').boundingBox()).y).toBeCloseTo(140, 0);
    });

    for (const mode of ['disabled', 'explicit container', 'unsupported', 'canceled']) {
        test(`keeps regular positioning when the top layer is ${mode}`, async ({ page }) => {
            await page.evaluate((mode) => {
                if (mode === 'unsupported') {
                    delete HTMLElement.prototype.showPopover;
                } else if (mode === 'canceled') {
                    document.addEventListener('beforetoggle', (event) => event.preventDefault(), { capture: true });
                }

                UI.Popover.init(document.querySelector('#trigger'), {
                    title: 'Fallback',
                    topLayer: mode !== 'disabled',
                    appendTo: mode === 'explicit container' ? document.body : null,
                }).show();
            }, mode);
            const panel = page.locator('.popover');
            await expect(panel).toBeVisible();
            await expect(panel).not.toHaveAttribute('popover');
            await expect(panel).toHaveAttribute('data-ui-placement');
            if (mode === 'explicit container') {
                await expect(page.locator('body > .popover')).toHaveCount(1);
            }
        });
    }

    test('releases the panel after each hide and show cycle', async ({ page }) => {
        const results = await page.evaluate(async () => {
            const trigger = document.querySelector('#trigger');
            const instance = UI.Tooltip.init(trigger, { title: 'Test', animation: false });
            const hidden = [];
            for (let i = 0; i < 2; i++) {
                instance.show();
                await Promise.resolve();
                const panel = trigger.nextElementSibling;
                instance.hide();
                await Promise.resolve();
                hidden.push(!panel.isConnected && !panel.hasAttribute('popover') && !trigger.hasAttribute('aria-describedby'));
            }
            return hidden;
        });
        expect(results).toEqual([true, true]);
    });

    test('leaves a caller-managed popover alone', async ({ page }) => {
        const state = await page.evaluate(() => {
            const trigger = document.querySelector('#trigger');
            const panel = document.createElement('div');
            panel.setAttribute('popover', 'auto');
            trigger.after(panel);
            const instance = UI.Popper.init(panel, { reference: trigger, topLayer: true });
            const open = typeof panel.showPopover === 'function' && panel.matches(':popover-open');
            instance.dispose();
            return { open, attribute: panel.getAttribute('popover') };
        });
        expect(state).toEqual({ open: false, attribute: 'auto' });
    });

    for (const [placement, position, dir, x, y] of [
        ['bottom', 'center', 'ltr', 340, 265],
        ['top', 'end', 'ltr', 360, 195],
        ['bottom', 'start', 'rtl', 360, 265],
        ['start', 'center', 'ltr', 255, 230],
        ['end', 'end', 'rtl', 255, 240],
        ['end', 'start', 'ltr', 425, 220],
    ]) {
        test(`positions ${dir} ${placement}/${position} after a trigger moves and update runs`, async ({ page }) => {
            await page.evaluate(({ placement, position, dir }) => {
                const trigger = document.querySelector('#trigger');
                trigger.dir = dir;
                const panel = document.createElement('div');
                panel.style.cssText = 'width:60px;height:20px;margin:0;border:0;padding:0';
                trigger.after(panel);
                UI.Popper.init(panel, { reference: trigger, topLayer: true, placement, position, spacing: 5, fixed: true });
            }, { placement, position, dir });
            const panel = page.locator('#trigger + div');
            const box = await panel.boundingBox();
            expect(box.x).toBeCloseTo(x, 0);
            expect(box.y).toBeCloseTo(y, 0);
            await panel.evaluate((node) => {
                document.querySelector('#clip').style.left = '340px';
                UI.Popper.init(node).update();
            });
            expect((await panel.boundingBox()).x).toBeCloseTo(x + 20, 0);
        });
    }
});
