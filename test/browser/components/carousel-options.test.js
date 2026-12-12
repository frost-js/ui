import { expect, test } from '#test';
import { advanceClock } from '../../setup/browser.js';
import { setupCarousel } from '../../setup/carousel.js';

test.use({ reducedMotion: 'no-preference' });

test.use({ mockClock: true });

test.describe('Carousel', () => {
    test.beforeEach(setupCarousel);

    test.describe('interval option', () => {
        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1, { interval: 300 }).cycle();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#carousel1')
                        .carousel({ interval: 300 })
                        .cycle();
                },
            },
        ]) {
            test(`works with interval option (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                await advanceClock(page, 300);

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });
        }

        test('works with interval option (data-ui-interval)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiInterval: 300 });
                UI.Carousel.init(carousel1).cycle();
            });
            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-interval', '300');
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 300);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('keyboard option', () => {
        test('shows the next item on right arrow', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
            });
            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowRight' });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('shows the previous item on left arrow', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowLeft' });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('shows the next item on left arrow in RTL', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                carousel1.dir = 'rtl';
                UI.Carousel.init(carousel1);
            });
            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowLeft' });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('shows the previous item on right arrow in RTL', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                carousel1.dir = 'rtl';
                UI.Carousel.init(carousel1);
            });
            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowRight' });

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1, { keyboard: false });
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#carousel1').carousel({ keyboard: false });
                },
            },
        ]) {
            test(`works with keyboard option and next (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowRight' });

                await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            });

            test(`works with keyboard option and prev (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowLeft' });

                await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            });
        }

        test('works with keyboard option and next (data-ui-keyboard)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiKeyboard: false });
                UI.Carousel.init(carousel1);
            });
            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowRight' });

            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-keyboard', 'false');
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
        });

        test('works with keyboard option and prev (data-ui-keyboard)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiKeyboard: false });
                UI.Carousel.init(carousel1);
            });
            await page.locator('#carousel1').dispatchEvent('keydown', { code: 'ArrowLeft' });

            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-keyboard', 'false');
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('pause option', () => {
        test('pauses on mouseenter', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).cycle();
            });
            await page.locator('#carousel1').dispatchEvent('mouseenter');

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-item-3')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('resumes on mouseleave', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).cycle();
            });
            await page.locator('#carousel1').dispatchEvent('mouseenter');
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await page.locator('#carousel1').dispatchEvent('mouseleave');
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1, { pause: false }).cycle();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#carousel1')
                        .carousel({ pause: false })
                        .cycle();
                },
            },
        ]) {
            test(`works with pause option (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await page.locator('#carousel1').dispatchEvent('mouseenter');
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                await advanceClock(page, 5000);

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });
        }

        test('works with pause option (data-ui-pause)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiPause: false });
                UI.Carousel.init(carousel1).cycle();
            });
            await page.locator('#carousel1').dispatchEvent('mouseenter');
            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-pause', 'false');
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('wrap option', () => {
        test('wraps around to first item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).next();
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('wraps around to last item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).prev();
            });

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        for (const { name, prepare, run } of [
            {
                name: 'class',
                prepare: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1, { wrap: false }).show(2);
                },
                run: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1).next();
                },
            },
            {
                name: 'QuerySet',
                prepare: () => {
                    $('#carousel1')
                        .carousel({ wrap: false })
                        .show(2);
                },
                run: () => {
                    $('#carousel1').carousel('next');
                },
            },
        ]) {
            test(`works with wrap option and next (${name})`, async ({ page }) => {
                await page.evaluate(prepare);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

                await page.evaluate(run);

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });
        }

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const carousel1 = $.findOne('#carousel1');
                    UI.Carousel.init(carousel1, { wrap: false }).prev();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#carousel1')
                        .carousel({ wrap: false })
                        .prev();
                },
            },
        ]) {
            test(`works with wrap option and prev (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            });
        }

        test('works with wrap option and next (data-ui-wrap)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiWrap: false });
                UI.Carousel.init(carousel1).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).next();
            });

            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-wrap', 'false');
            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('works with wrap option and prev (data-ui-wrap)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiWrap: false });
                UI.Carousel.init(carousel1).prev();
            });

            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-wrap', 'false');
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
        });
    });
});
