import { expect, test } from '#test';
import { setupOffcanvas } from '../../setup/offcanvas.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Offcanvas', () => {
    test.beforeEach(setupOffcanvas);

    test.describe('events', () => {
        test('triggers show event', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                let triggered = false;

                $.addEvent(offcanvas1, 'show.ui.offcanvas', () => {
                    triggered = true;
                });
                UI.Offcanvas.init(offcanvas1).show();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers shown event', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                window.offcanvasShownEventTriggered = false;

                $.addEvent(offcanvas1, 'shown.ui.offcanvas', () => {
                    window.offcanvasShownEventTriggered = true;
                });
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            expect(await page.evaluate(() => window.offcanvasShownEventTriggered)).toBe(true);
        });

        test('triggers hide event', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            const eventTriggered = await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                let triggered = false;

                $.addEvent(offcanvas1, 'hide.ui.offcanvas', () => {
                    triggered = true;
                });
                UI.Offcanvas.init(offcanvas1).hide();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers hidden event', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                window.offcanvasHiddenEventTriggered = false;

                $.addEvent(offcanvas1, 'hidden.ui.offcanvas', () => {
                    window.offcanvasHiddenEventTriggered = true;
                });
                UI.Offcanvas.init(offcanvas1).hide();
            });

            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'false');
            expect(await page.evaluate(() => window.offcanvasHiddenEventTriggered)).toBe(true);
        });

        test('triggers show event (toggle)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                let triggered = false;

                $.addEvent(offcanvas1, 'show.ui.offcanvas', () => {
                    triggered = true;
                });
                UI.Offcanvas.init(offcanvas1).toggle();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers shown event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                window.offcanvasShownEventTriggered = false;

                $.addEvent(offcanvas1, 'shown.ui.offcanvas', () => {
                    window.offcanvasShownEventTriggered = true;
                });
                UI.Offcanvas.init(offcanvas1).toggle();
            });

            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            expect(await page.evaluate(() => window.offcanvasShownEventTriggered)).toBe(true);
        });

        test('triggers hide event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            const eventTriggered = await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                let triggered = false;

                $.addEvent(offcanvas1, 'hide.ui.offcanvas', () => {
                    triggered = true;
                });
                UI.Offcanvas.init(offcanvas1).toggle();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers hidden event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                window.offcanvasHiddenEventTriggered = false;

                $.addEvent(offcanvas1, 'hidden.ui.offcanvas', () => {
                    window.offcanvasHiddenEventTriggered = true;
                });
                UI.Offcanvas.init(offcanvas1).toggle();
            });

            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'false');
            expect(await page.evaluate(() => window.offcanvasHiddenEventTriggered)).toBe(true);
        });

        test('can be prevented from showing', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.addEvent(offcanvas1, 'show.ui.offcanvas', () => false);
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('aria-hidden');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('aria-modal');
            await expect(page.locator('body')).not.toHaveClass('offcanvas-backdrop');
        });

        test('can be prevented from showing (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.addEvent(offcanvas1, 'show.ui.offcanvas', (event) => {
                    event.preventDefault();
                });
                UI.Offcanvas.init(offcanvas1).show();
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('aria-hidden');
            await expect(page.locator('#offcanvas1')).not.toHaveAttribute('aria-modal');
            await expect(page.locator('body')).not.toHaveClass('offcanvas-backdrop');
        });

        test('can be prevented from hiding', async ({ page }) => {
            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                UI.Offcanvas.init(offcanvas1).show();
            });
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const offcanvas1 = $.findOne('#offcanvas1');
                $.addEvent(offcanvas1, 'hide.ui.offcanvas', () => false);
                UI.Offcanvas.init(offcanvas1).hide();
            });

            await expect(page.locator('#offcanvas1')).toHaveClass('offcanvas offcanvas-start show');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#offcanvas1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('body')).toHaveClass('offcanvas-backdrop');
        });
    });
});
