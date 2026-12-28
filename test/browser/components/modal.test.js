import { expect, test } from '#test';
import { advanceClock } from '../../setup/browser.js';
import { setupModal } from '../../setup/modal.js';
import { expectStyles } from '../../support/assertions/styles.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Modal', () => {
    test.beforeEach(setupModal);

    test.describe('#init', () => {
        for (const { name, init } of [
            {
                name: 'class',
                init: (selector) => UI.Modal.init($.findOne(selector)),
            },
            {
                name: 'QuerySet',
                init: (selector) => $(selector).modal(),
            },
        ]) {
            test(`creates a modal (${name})`, async ({ page }) => {
                const instance = await page.evaluateHandle(init, '#modal1');

                expect(await instance.evaluate((value) => value instanceof UI.Modal)).toBe(true);
                expect(await page.evaluate(() =>
                    $.getData('#modal1', 'modal') instanceof UI.Modal)).toBe(true);
            });
        }

        test('creates a modal (data-ui-toggle)', async ({ page }) => {
            await page.locator('#modal-toggle-1').click();

            expect(await page.evaluate(() =>
                $.getData('#modal1', 'modal') instanceof UI.Modal)).toBe(true);
        });

        test.describe('failed initialization', () => {
            test('cleans up registration when immediate showing cannot acquire scroll locks', async ({ page }) => {
                const state = await page.evaluate(() => {
                    const node = $.findOne('#modal1');
                    const release = $.setStyleLock(document.body, 'overflow-y', 'scroll');
                    let message = null;

                    try {
                        UI.Modal.init(node, { show: true });
                    } catch (error) {
                        message = error.message;
                    } finally {
                        release();
                    }

                    return {
                        message,
                        registered: $.hasData(node, 'modal'),
                        focusTrap: $.hasData(node, 'focustrap'),
                        backdrops: $.find('.modal-backdrop').length,
                        open: $.hasClass(document.body, 'modal-open'),
                    };
                });

                expect(state).toEqual({
                    message: 'CSS property "overflow-y" is already locked.',
                    registered: false,
                    focusTrap: false,
                    backdrops: 0,
                    open: false,
                });
                await page.evaluate(() => UI.Modal.init($.findOne('#modal1')));
                expect(await page.evaluate(() => $.hasData('#modal1', 'modal'))).toBe(true);
            });
        });
    });

    test.describe('#dispose', () => {
        test.use({ mockClock: true });

        for (const { name, dispose } of [
            {
                name: 'class',
                dispose: (selector) => {
                    UI.Modal.init($.findOne(selector)).dispose();
                },
            },
            {
                name: 'QuerySet',
                dispose: (selector) => {
                    $(selector).modal('dispose');
                },
            },
        ]) {
            test(`removes the modal (${name})`, async ({ page }) => {
                await page.evaluate(dispose, '#modal1');

                expect(await page.evaluate(() => $.hasData('#modal1', 'modal'))).toBe(false);
            });
        }

        test('cleans up a shown modal', async ({ page }) => {
            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });

                const modal1 = $.findOne('#modal1');

                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            const hiddenEventTriggered = await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                let triggered = false;

                $.addEvent(modal1, 'hidden.ui.modal', () => {
                    triggered = true;
                });
                UI.Modal.init(modal1).dispose();

                return triggered;
            });

            expect(hiddenEventTriggered).toBe(false);
            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
            await expect(page.locator('body')).not.toHaveClass(/\bmodal-open\b/);
            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: '10px' },
                },
                {
                    selectors: ['#modal-dialog-1'],
                    styles: { paddingRight: '' },
                },
            ]);
            expect(await page.evaluate(() => $.hasData('#modal1', 'modal'))).toBe(false);
        });

        test('cleans up while showing', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');

                window.modalDisposeEvents = {
                    hidden: false,
                    shown: false,
                };
                $.addEvent(modal1, 'hidden.ui.modal', () => {
                    window.modalDisposeEvents.hidden = true;
                });
                $.addEvent(modal1, 'shown.ui.modal', () => {
                    window.modalDisposeEvents.shown = true;
                });

                const modal = UI.Modal.init(modal1);

                modal.show();
                modal.dispose();
            });

            await advanceClock(page, 1000);

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
            await expect(page.locator('body')).not.toHaveClass(/\bmodal-open\b/);
            expect(await page.evaluate(() => window.modalDisposeEvents)).toEqual({
                hidden: false,
                shown: false,
            });
        });
    });

    test.describe('#show', () => {
        for (const { name, show } of [
            {
                name: 'class',
                show: (selector) => {
                    UI.Modal.init($.findOne(selector)).show();
                },
            },
            {
                name: 'QuerySet',
                show: (selector) => {
                    $(selector).modal('show');
                },
            },
        ]) {
            test(`shows the modal (${name})`, async ({ page }) => {
                await page.evaluate(show, '#modal1');

                await expect(page.locator('#modal1')).toHaveClass('modal show');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('#modal2')).toHaveClass('modal');
                await expect(page.locator('.modal-backdrop')).toHaveCount(1);
                await expect(page.locator('.modal-backdrop')).not.toHaveAttribute('style');
                await expect(page.locator('body')).toHaveClass(/\bmodal-open\b/);
            });
        }

        test('shows the modal (data-ui-toggle)', async ({ page }) => {
            await page.locator('#modal-toggle-1').click();

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('#modal2')).toHaveClass('modal');
        });

        test('keeps the header and footer visible when the modal body scrolls on narrow screens', async ({ page }) => {
            await page.setViewportSize({ width: 375, height: 600 });
            await page.evaluate(() => {
                const dialog = $.findOne('#modal-dialog-1');
                $.addClass(dialog, 'modal-dialog-scrollable');
                $.setHtml(dialog,
                    '<div class="modal-content">' +
                    '<div class="modal-header">Title</div>' +
                    '<div class="modal-body"><div style="height: 200vh"></div></div>' +
                    '<div class="modal-footer">Actions</div>' +
                    '</div>',
                );
            });

            await page.locator('#modal-toggle-1').click();
            const body = page.locator('#modal1 .modal-body');
            await body.evaluate((node) => {
                node.scrollTop = 100;
            });

            await expect(body).toHaveJSProperty('scrollTop', 100);
            await expect(page.locator('#modal1 .modal-header')).toBeInViewport({ ratio: 1 });
            await expect(page.locator('#modal1 .modal-footer')).toBeInViewport({ ratio: 1 });
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                const modal = UI.Modal.init(modal1);
                modal.show();
                modal.show();
                modal.show();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });

        test('can be called on shown modal', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
        });

        test('allows modals to stack', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal2 = $.findOne('#modal2');
                UI.Modal.init(modal2).show();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('#modal2')).toHaveClass('modal show');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal2')).toHaveAttribute('style', 'z-index: 1080;');
            await expect(page.locator('#modal-dialog-2')).not.toHaveAttribute('style');
            await expect(page.locator('.modal-backdrop')).toHaveCount(2);
            await expect(page.locator('.modal-backdrop').nth(0)).not.toHaveAttribute('style');
            await expect(page.locator('.modal-backdrop').nth(1)).toHaveAttribute('style', 'z-index: 1070;');
        });

        for (const property of ['overflow-y', 'z-index']) {
            test(`rolls back a failed ${property} lock and allows showing again`, async ({ page }) => {
                await page.evaluate(() => {
                    document.body.style.setProperty('overflow-x', 'clip', 'important');
                    document.body.style.setProperty('overflow-y', 'scroll', 'important');
                    document.body.style.setProperty('padding-right', '7px', 'important');
                    document.body.style.minHeight = '2000px';
                    $.findOne('#modal1').style.setProperty('z-index', '13', 'important');
                    UI.Modal.init($.findOne('#modal1'));
                });

                const held = await page.evaluateHandle((property) => $.setStyleLock(
                    property === 'z-index' ? '#modal1' : document.body,
                    property,
                    property === 'z-index' ? '27' : 'auto',
                ), property);

                await expect(page.evaluate(() => UI.Modal.init($.findOne('#modal1')).show()))
                    .rejects.toThrow(`CSS property "${property}" is already locked.`);

                await expect(page.locator('#modal1')).not.toHaveClass(/\bshow\b/);
                await expect(page.locator('.modal-backdrop')).toHaveCount(0);
                expect(await page.evaluate(() => $.hasData('#modal1', 'modal'))).toBe(true);

                await held.evaluate((release) => release());

                await expectStyles(page, [
                    {
                        selectors: ['body'],
                        styles: {
                            overflowX: 'clip',
                            overflowY: 'scroll',
                            paddingRight: '7px',
                        },
                    },
                    {
                        selectors: ['#modal1'],
                        styles: { zIndex: '13' },
                    },
                ]);

                await page.evaluate(() => UI.Modal.init($.findOne('#modal1')).show());

                await expect(page.locator('#modal1')).toBeVisible();
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

                await page.evaluate(() => UI.Modal.init($.findOne('#modal1')).hide());

                await expect(page.locator('#modal1')).toBeHidden();
                await expectStyles(page, [
                    {
                        selectors: ['body'],
                        styles: {
                            overflowX: 'clip',
                            overflowY: 'scroll',
                            paddingRight: '7px',
                        },
                    },
                    {
                        selectors: ['#modal1'],
                        styles: { zIndex: '13' },
                    },
                ]);

                for (const name of ['overflow-x', 'overflow-y', 'padding-right']) {
                    expect(await page.locator('body').evaluate((node, name) => node.style.getPropertyPriority(name), name)).toBe('important');
                }

                expect(await page.locator('#modal1').evaluate((node) => node.style.getPropertyPriority('z-index'))).toBe('important');
            });
        }
    });

    test.describe('#hide', () => {
        for (const { name, show, hide } of [
            {
                name: 'class',
                show: (selector) => {
                    UI.Modal.init($.findOne(selector)).show();
                },
                hide: (selector) => {
                    UI.Modal.init($.findOne(selector)).hide();
                },
            },
            {
                name: 'QuerySet',
                show: (selector) => {
                    $(selector).modal('show');
                },
                hide: (selector) => {
                    $(selector).modal('hide');
                },
            },
        ]) {
            test(`hides the modal (${name})`, async ({ page }) => {
                await page.evaluate(show, '#modal1');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

                await page.evaluate(hide, '#modal1');

                await expect(page.locator('#modal1')).toHaveClass('modal');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('#modal2')).toHaveClass('modal');
                await expect(page.locator('.modal-backdrop')).toHaveCount(0);
                await expect(page.locator('body')).not.toHaveClass(/\bmodal-open\b/);
            });
        }

        test('hides the modal (data-ui-dismiss)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('#button1').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('#modal2')).toHaveClass('modal');
        });

        test('does not remove the modal after hiding', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');

            expect(await page.evaluate(() =>
                $.getData('#modal1', 'modal') instanceof UI.Modal)).toBe(true);
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                const modal = UI.Modal.init(modal1);
                modal.hide();
                modal.hide();
                modal.hide();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('can be called on hidden modal', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('reindexes remaining modals when an older modal is hidden', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal2 = $.findOne('#modal2');
                UI.Modal.init(modal2).show();
            });
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');

            await expect(page.locator('#modal2')).toHaveAttribute('style', '');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
            await expect(page.locator('.modal-backdrop')).toHaveAttribute('style', '');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await expect(page.locator('#modal1')).toHaveAttribute('style', 'z-index: 1080;');
            await expect(page.locator('.modal-backdrop').nth(1)).toHaveAttribute('style', 'z-index: 1070;');

            await page.keyboard.press('Escape');

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');
        });

        test('does not close stacked modals (data-ui-dismiss)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal2 = $.findOne('#modal2');
                UI.Modal.init(modal2).show();
            });
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('#button2').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal2')).toHaveClass('modal');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#modal2')).toHaveAttribute('style', '');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });
    });

    test.describe('#toggle (show)', () => {
        for (const { name, toggle } of [
            {
                name: 'class',
                toggle: (selector) => {
                    UI.Modal.init($.findOne(selector)).toggle();
                },
            },
            {
                name: 'QuerySet',
                toggle: (selector) => {
                    $(selector).modal('toggle');
                },
            },
        ]) {
            test(`shows the modal (${name})`, async ({ page }) => {
                await page.evaluate(toggle, '#modal1');

                await expect(page.locator('#modal1')).toHaveClass('modal show');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('#modal2')).toHaveClass('modal');
            });
        }

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                const modal = UI.Modal.init(modal1);
                modal.toggle();
                modal.toggle();
                modal.toggle();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });
    });

    test.describe('#toggle (hide)', () => {
        for (const { name, show, toggle } of [
            {
                name: 'class',
                show: (selector) => {
                    UI.Modal.init($.findOne(selector)).show();
                },
                toggle: (selector) => {
                    UI.Modal.init($.findOne(selector)).toggle();
                },
            },
            {
                name: 'QuerySet',
                show: (selector) => {
                    $(selector).modal('show');
                },
                toggle: (selector) => {
                    $(selector).modal('toggle');
                },
            },
        ]) {
            test(`hides the modal (${name})`, async ({ page }) => {
                await page.evaluate(show, '#modal1');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

                await page.evaluate(toggle, '#modal1');

                await expect(page.locator('#modal1')).toHaveClass('modal');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('#modal2')).toHaveClass('modal');
            });
        }

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                const modal = UI.Modal.init(modal1);
                modal.toggle();
                modal.toggle();
                modal.toggle();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });
    });
});
