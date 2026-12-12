import { expect, test } from '#test';
import { setupOffcanvas } from '../../setup/offcanvas.js';
import { expectStyles } from '../../support/assertions/styles.js';
import { measureScrollbarSize } from '../../support/measurements/scrollbar.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Offcanvas', () => {
    test.beforeEach(setupOffcanvas);

    test.describe('keyboard option', () => {
        test('hides the offcanvas on escape', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.keyboard.press('Escape');

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const offcanvas1 = $.findOne('#offcanvas1');
                    UI.Offcanvas.init(offcanvas1, { keyboard: false }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#offcanvas1')
                        .offcanvas({ keyboard: false })
                        .show();
                },
            },
        ]) {
            test(`works with keyboard option (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

                await page.keyboard.press('Escape');

                await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start show');
                await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
                await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
            });
        }

        test('works with keyboard option (data-ui-keyboard)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.setDataset(offcanvas1, { uiKeyboard: false });
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.keyboard.press('Escape');

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start show');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('data-ui-keyboard', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });
    });

    test.describe('backdrop option', () => {
        test('adds backdrop to document body', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expect(page.locator('body')).toHaveClass('offcanvas-backdrop');
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const offcanvas1 = $.findOne('#offcanvas1');
                    UI.Offcanvas.init(offcanvas1, { backdrop: false }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#offcanvas1')
                        .offcanvas({ backdrop: false })
                        .show();
                },
            },
        ]) {
            test(`works with backdrop option (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expect(page.locator('body')).not.toHaveClass('offcanvas-backdrop');
            });
        }

        test('works with backdrop option (data-ui-backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.setDataset(offcanvas1, { uiBackdrop: false });
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expect(page.locator('body')).not.toHaveClass('offcanvas-backdrop');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('data-ui-backdrop', 'false');
        });

        test('hides the offcanvas on document click (with backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                $.click(document.body);
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });

        test('does not hide the offcanvas on document click (without backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1, { backdrop: false }).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                $.click(document.body);
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start show');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });

        test('does not hide the offcanvas on document click (mousedown on offcanvas)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                $.triggerEvent('#offcanvas1', 'mousedown');
                $.click(document.body);
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start show');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });

        test('hides the offcanvas on offcanvas click (mousedown on backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                $.triggerEvent(document.body, 'mousedown');
            });
            await page.evaluate(() => {
                $.click('#offcanvas1');
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('style');
            await expect(page.locator('#offcanvas2')).toHaveClass('offcanvas offcanvas-start');
        });
    });

    test.describe('scroll option', () => {
        test('prevents scroll on document body', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { overflow: 'hidden' },
                },
            ]);
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const offcanvas1 = $.findOne('#offcanvas1');
                    UI.Offcanvas.init(offcanvas1, { scroll: true }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#offcanvas1')
                        .offcanvas({ scroll: true })
                        .show();
                },
            },
        ]) {
            test(`works with scroll option (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expectStyles(page, [
                    {
                        selectors: ['body'],
                        styles: { overflow: '' },
                    },
                ]);
            });
        }

        test('works with scroll option (data-ui-scroll)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.setDataset(offcanvas1, { uiScroll: true });
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { overflow: '' },
                },
            ]);
            await expect(page.locator('#offcanvas1')).toHaveAttribute('data-ui-scroll', 'true');
        });
    });

    test.describe('scroll padding', () => {
        test('adds scroll padding to document body', async ({ page }) => {
            const scrollbarSize = await measureScrollbarSize(page);
            const paddingRight = scrollbarSize ?
                `${scrollbarSize}px` :
                '';

            await page.evaluate(() => {
                $.setStyle(document.body, { height: '2000px' });
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight },
                },
            ]);
        });

        test('does not add padding if scrollbars are hidden', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: '' },
                },
            ]);
        });

        test('works with existing padding', async ({ page }) => {
            const scrollbarSize = await measureScrollbarSize(page);

            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: `${scrollbarSize + 10}px` },
                },
            ]);
        });

        test('restores scroll padding to document body', async ({ page }) => {
            await page.evaluate(() => {
                $.setStyle(document.body, { height: '2000px' });
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).hide();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: '' },
                },
            ]);
        });

        test('restores existing scroll padding to document body', async ({ page }) => {
            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).hide();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: '10px' },
                },
            ]);
        });
    });
});
