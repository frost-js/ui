import { expect, test } from '#test';
import { setupModal } from '../../setup/modal.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Modal', () => {
    test.beforeEach(setupModal);

    test.describe('events', () => {
        test('triggers show event', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                let triggered = false;

                $.addEvent(modal1, 'show.ui.modal', () => {
                    triggered = true;
                });
                UI.Modal.init(modal1).show();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers shown event', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                window.modalShownEventTriggered = false;

                $.addEvent(modal1, 'shown.ui.modal', () => {
                    window.modalShownEventTriggered = true;
                });
                UI.Modal.init(modal1).show();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            expect(await page.evaluate(() => window.modalShownEventTriggered)).toBe(true);
        });

        test('triggers hide event', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            const eventTriggered = await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                let triggered = false;

                $.addEvent(modal1, 'hide.ui.modal', () => {
                    triggered = true;
                });
                UI.Modal.init(modal1).hide();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers hidden event', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                window.modalHiddenEventTriggered = false;

                $.addEvent(modal1, 'hidden.ui.modal', () => {
                    window.modalHiddenEventTriggered = true;
                });
                UI.Modal.init(modal1).hide();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            expect(await page.evaluate(() => window.modalHiddenEventTriggered)).toBe(true);
        });

        test('triggers show event (toggle)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                let triggered = false;

                $.addEvent(modal1, 'show.ui.modal', () => {
                    triggered = true;
                });
                UI.Modal.init(modal1).toggle();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers shown event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                window.modalShownEventTriggered = false;

                $.addEvent(modal1, 'shown.ui.modal', () => {
                    window.modalShownEventTriggered = true;
                });
                UI.Modal.init(modal1).toggle();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            expect(await page.evaluate(() => window.modalShownEventTriggered)).toBe(true);
        });

        test('triggers hide event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            const eventTriggered = await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                let triggered = false;

                $.addEvent(modal1, 'hide.ui.modal', () => {
                    triggered = true;
                });
                UI.Modal.init(modal1).toggle();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers hidden event (toggle)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                window.modalHiddenEventTriggered = false;

                $.addEvent(modal1, 'hidden.ui.modal', () => {
                    window.modalHiddenEventTriggered = true;
                });
                UI.Modal.init(modal1).toggle();
            });

            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            expect(await page.evaluate(() => window.modalHiddenEventTriggered)).toBe(true);
        });

        test('can be prevented from showing', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.addEvent(modal1, 'show.ui.modal', () => false);
                UI.Modal.init(modal1).show();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-hidden');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-modal');
            await expect(page.locator('body')).not.toHaveClass(/\bmodal-open\b/);
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('can be prevented from showing (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.addEvent(modal1, 'show.ui.modal', (event) => {
                    event.preventDefault();
                });
                UI.Modal.init(modal1).show();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-hidden');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-modal');
            await expect(page.locator('body')).not.toHaveClass(/\bmodal-open\b/);
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('can be prevented from hiding', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.addEvent(modal1, 'hide.ui.modal', () => false);
                UI.Modal.init(modal1).hide();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('body')).toHaveClass(/\bmodal-open\b/);
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });

        test('can be prevented from hiding (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.addEvent(modal1, 'hide.ui.modal', (event) => {
                    event.preventDefault();
                });
                UI.Modal.init(modal1).hide();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('body')).toHaveClass(/\bmodal-open\b/);
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });
    });
});
