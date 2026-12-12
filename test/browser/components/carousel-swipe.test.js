import { expect, test } from '#test';
import { advanceClock } from '../../setup/browser.js';
import { setupCarousel } from '../../setup/carousel.js';
import { expectStyles } from '../../support/assertions/styles.js';

test.use({ reducedMotion: 'no-preference' });

test.use({ mockClock: true });

test.describe('Carousel', () => {
    test.beforeEach(setupCarousel);

    test.describe('swipe option', () => {
        for (const count of [0, 1]) {
            test(`ignores swipes and cycling with ${count} slides`, async ({ page }) => {
                const carousel = page.locator('#carousel1');
                await carousel.evaluate((node, count) => {
                    $.remove($.find('.carousel-item', node).slice(count));
                    const instance = UI.Carousel.init(node, { ride: 'carousel', interval: 100 });
                    instance.next();
                    node.dispatchEvent(new MouseEvent('mousedown', { clientX: 600 }));
                }, count);

                await expect(carousel).not.toHaveClass(/\bcarousel-dragging\b/);
                await page.evaluate(() => {
                    window.dispatchEvent(new MouseEvent('mousemove', { clientX: 100 }));
                    window.dispatchEvent(new MouseEvent('mouseup'));
                });
                await advanceClock(page, 1000);

                await expect(carousel.locator('.carousel-item.active')).toHaveCount(count);
                await expect(carousel.locator('.carousel-item[style]')).toHaveCount(0);
            });
        }

        test('cancels a drag when hidden and allows another swipe when visible', async ({ page }) => {
            const carousel = page.locator('#carousel1');
            await carousel.evaluate((node) => {
                UI.Carousel.init(node);
                node.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 300 }));
            });
            await expectStyles(page, [
                { selectors: ['#carousel-1-item-1'], styles: { transform: 'translateX(-25%)' } },
            ]);

            await carousel.evaluate((node) => {
                node.style.display = 'none';
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 200 }));
            });
            await expect(carousel).not.toHaveClass(/\bcarousel-dragging\b/);
            await expectStyles(page, [
                { selectors: ['#carousel-1-item-1', '#carousel-1-item-2'], styles: { transform: '', display: '' } },
            ]);

            await carousel.evaluate((node) => {
                window.dispatchEvent(new MouseEvent('mouseup'));
                node.style.display = '';
            });
            await expect(carousel.locator('.carousel-item.active')).toHaveId('carousel-1-item-1');

            await carousel.evaluate((node) => {
                node.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 200 }));
                window.dispatchEvent(new MouseEvent('mouseup'));
            });
            await advanceClock(page, 1000);
            await expect(carousel.locator('.carousel-item.active')).toHaveId('carousel-1-item-2');
        });

        test('swipes to next item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 300 }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1'],
                    styles: { transform: 'translateX(-25%)' },
                },
                {
                    selectors: ['#carousel-1-item-2'],
                    styles: {
                        display: 'block',
                        transform: 'translateX(75%)',
                    },
                },
            ]);
        });

        test('swipes to previous item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 500 }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1'],
                    styles: { transform: 'translateX(25%)' },
                },
                {
                    selectors: ['#carousel-1-item-3'],
                    styles: {
                        display: 'block',
                        transform: 'translateX(-75%)',
                    },
                },
            ]);
        });

        test('swipes with touch events', async ({ page }) => {
            const hasTouch = await page.evaluate(() => {
                if (typeof Touch !== 'function' || typeof TouchEvent !== 'function') {
                    return false;
                }

                try {
                    const touch = new Touch({
                        identifier: 1,
                        target: document.body,
                    });

                    new TouchEvent('touchstart', {
                        touches: [touch],
                    });

                    return true;
                } catch {
                    return false;
                }
            });

            test.skip(!hasTouch, 'Touch constructors are not usable in this browser.');

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new TouchEvent('touchstart', {
                    touches: [new Touch({
                        identifier: Date.now(),
                        target: carousel1,
                        pageX: 400,
                    })],
                }));
                window.dispatchEvent(new TouchEvent('touchmove', {
                    touches: [new Touch({
                        identifier: Date.now(),
                        target: window,
                        pageX: 300,
                    })],
                }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1'],
                    styles: { transform: 'translateX(-25%)' },
                },
                {
                    selectors: ['#carousel-1-item-2'],
                    styles: {
                        display: 'block',
                        transform: 'translateX(75%)',
                    },
                },
            ]);
        });

        test('swipes to next item in RTL', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                carousel1.dir = 'rtl';
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 550 }));
                window.dispatchEvent(new MouseEvent('mouseup'));
            });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('advances across complete items during a long drag', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const width = $.width(carousel1);
                UI.Carousel.init(carousel1);

                carousel1.dispatchEvent(new MouseEvent('mousedown', {
                    clientX: width * 1.5,
                }));
                window.dispatchEvent(new MouseEvent('mousemove', {
                    clientX: width * .25,
                }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: [
                        '#carousel-1-item-1',
                        '#carousel-1-item-2',
                        '#carousel-1-item-3',
                    ],
                    styles: { transform: '' },
                },
            ]);
        });

        test('animates to next item after swiping', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 250 }));
            });
            await page.evaluate(() => {
                window.dispatchEvent(new MouseEvent('mouseup'));
            });
            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('works with swipe option', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1, { swipe: false });
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 500 }));
            });
            await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1', '#carousel-1-item-3'],
                    styles: { transform: '' },
                },
            ]);
        });

        test('works with swipe option (QuerySet)', async ({ page }) => {
            await page.evaluate(() => {
                $('#carousel1').carousel({ swipe: false });
                const carousel1 = $.findOne('#carousel1');
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 500 }));
            });
            await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
        });

        test('works with swipe option (data-ui-swipe)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.setDataset(carousel1, { uiSwipe: false });
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 500 }));
            });

            await expect(page.locator('#carousel1')).toHaveAttribute('data-ui-swipe', 'false');
            await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
        });

        test('does not swipe to next item with wrap option', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1, { wrap: false }).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 300 }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-3'],
                    styles: { transform: '' },
                },
            ]);
        });

        test('does not swipe to previous item with wrap option', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1, { wrap: false });
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 500 }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1'],
                    styles: { transform: '' },
                },
            ]);
        });

        test('pauses while swiping', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 300 }));
            });

            await expect(page.locator('#carousel1')).toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1'],
                    styles: { transform: 'translateX(-25%)' },
                },
                {
                    selectors: ['#carousel-1-item-2'],
                    styles: {
                        display: 'block',
                        transform: 'translateX(75%)',
                    },
                },
            ]);
        });

        for (const { name, offsets, active } of [
            { name: 'no movement', offsets: [], active: 1 },
            { name: 'returning to the start', offsets: [-.2, 0], active: 1 },
            { name: 'reversing direction', offsets: [-.1, -.2, .2], active: 3 },
            { name: 'a short drag', offsets: [-.05], active: 1 },
        ]) {
            test(`restores temporary styles after ${name}`, async ({ page }) => {
                await page.evaluate(async (offsets) => {
                    const node = $.findOne('#carousel1');
                    UI.Carousel.init(node);
                    const width = $.width(node);

                    node.dispatchEvent(new MouseEvent('mousedown', { clientX: width / 2 }));

                    for (const offset of offsets) {
                        window.dispatchEvent(new MouseEvent('mousemove', { clientX: width * (.5 + offset) }));
                        await Promise.resolve();
                    }

                    window.dispatchEvent(new MouseEvent('mouseup'));
                }, offsets);
                await advanceClock(page, 1000);

                await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
                await expect(page.locator('#carousel1 .carousel-item.active')).toHaveAttribute('id', `carousel-1-item-${active}`);
                await expect(page.locator('#carousel1 .carousel-indicators .active')).toHaveAttribute('data-ui-slide-to', String(active - 1));
                await expectStyles(page, [
                    {
                        selectors: ['#carousel-1-item-1', '#carousel-1-item-2', '#carousel-1-item-3'],
                        styles: {
                            transform: '',
                            display: '',
                        },
                    },
                ]);
                expect(await page.locator('#carousel1').evaluate((node) => node.style.getPropertyValue('--ui-carousel-transition-scale'))).toBe('');

                await page.evaluate(() => UI.Carousel.init($.findOne('#carousel1')).next());

                await expect(page.locator('#carousel1 .carousel-indicators .active')).toHaveAttribute('data-ui-slide-to', String(active % 3));
            });
        }

        for (const { selector, property, value } of [
            { selector: '#carousel-1-item-2', property: 'transform', value: 'scale(1)' },
            { selector: '#carousel1', property: '--ui-carousel-transition-scale', value: '.75' },
        ]) {
            test.describe(`failed ${property} lock`, () => {
                test.use({
                    expectedBrowserErrors: [expect.stringContaining(`CSS property "${property}" is already locked.`)],
                });

                test(`recovers from a failed ${property} lock while dragging`, async ({ page }) => {
                    await page.evaluate(() => UI.Carousel.init($.findOne('#carousel1')));

                    const held = await page.evaluateHandle(({ selector, property, value }) =>
                        $.setStyleLock(selector, property, value), { selector, property, value });
                    const errorPromise = page.waitForEvent('pageerror');

                    await page.evaluate(() => {
                        const node = $.findOne('#carousel1');
                        const width = $.width(node);

                        node.dispatchEvent(new MouseEvent('mousedown', { clientX: width / 2 }));
                        window.dispatchEvent(new MouseEvent('mousemove', { clientX: width * .3 }));
                    });
                    await page.evaluate(() => window.dispatchEvent(new MouseEvent('mouseup')));

                    expect((await errorPromise).message).toContain(`CSS property "${property}" is already locked.`);

                    await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
                    await expect(page.locator('#carousel-1-item-1')).toHaveClass('carousel-item active');
                    expect(await page.locator(selector).evaluate((node, property) => node.style.getPropertyValue(property), property)).toBe(value);

                    await held.evaluate((release) => release());

                    await expectStyles(page, [
                        {
                            selectors: ['#carousel-1-item-1', '#carousel-1-item-2', '#carousel-1-item-3'],
                            styles: {
                                transform: '',
                                display: '',
                            },
                        },
                    ]);

                    await advanceClock(page, 5000);

                    await expect(page.locator('#carousel-1-slide-1')).toHaveClass('active');

                    await page.evaluate(() => {
                        const node = $.findOne('#carousel1');
                        const width = $.width(node);

                        node.dispatchEvent(new MouseEvent('mousedown', { clientX: width / 2 }));
                        window.dispatchEvent(new MouseEvent('mousemove', { clientX: width * .3 }));
                    });
                    await page.evaluate(() => window.dispatchEvent(new MouseEvent('mouseup')));

                    await expect(page.locator('#carousel-1-slide-2')).toHaveClass('active');
                    await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
                });
            });
        }
    });
});
