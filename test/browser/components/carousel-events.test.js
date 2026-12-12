import { expect, test } from '#test';
import { setupCarousel } from '../../setup/carousel.js';

test.use({ reducedMotion: 'no-preference' });

test.use({ mockClock: true });

test.describe('Carousel', () => {
    test.beforeEach(setupCarousel);

    test.describe('events', () => {
        test('triggers slide event', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                let triggered = false;

                $.addEvent(carousel1, 'slide.ui.carousel', () => {
                    triggered = true;
                });
                UI.Carousel.init(carousel1).cycle();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers slid event', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });
                UI.Carousel.init(carousel1).cycle();
            });

            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(true);
            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
        });

        test('triggers slide event (show)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                let triggered = false;

                $.addEvent(carousel1, 'slide.ui.carousel', () => {
                    triggered = true;
                });
                UI.Carousel.init(carousel1).show(1);

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers slid event (show)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });
                UI.Carousel.init(carousel1).show(1);
            });

            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(true);
            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
        });

        test('triggers slide event (slide)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                let triggered = false;

                $.addEvent(carousel1, 'slide.ui.carousel', () => {
                    triggered = true;
                });
                UI.Carousel.init(carousel1).slide(1);

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers slid event (slide)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });
                UI.Carousel.init(carousel1).slide(1);
            });

            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(true);
            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
        });

        test('triggers slide event (next)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                let triggered = false;

                $.addEvent(carousel1, 'slide.ui.carousel', () => {
                    triggered = true;
                });
                UI.Carousel.init(carousel1).next();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers slid event (next)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });
                UI.Carousel.init(carousel1).next();
            });

            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(true);
            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
        });

        test('triggers slide event (prev)', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                let triggered = false;

                $.addEvent(carousel1, 'slide.ui.carousel', () => {
                    triggered = true;
                });
                UI.Carousel.init(carousel1).prev();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers slid event (prev)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });
                UI.Carousel.init(carousel1).prev();
            });

            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(true);
            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
        });

        test('uses the physical direction for slide events in RTL', async ({ page }) => {
            const direction = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                carousel1.dir = 'rtl';
                let direction;

                $.addEvent(carousel1, 'slide.ui.carousel', (event) => {
                    direction = event.direction;
                });
                UI.Carousel.init(carousel1).next();

                return direction;
            });

            expect(direction).toBe('left');
        });

        test('can start another slide from the slid event', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                let firstSlide = true;

                window.carouselSecondSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    if (firstSlide) {
                        firstSlide = false;
                        carousel.next();
                    } else {
                        window.carouselSecondSlidEventTriggered = true;
                    }
                });

                carousel.next();
            });

            await page.waitForFunction(() => window.carouselSecondSlidEventTriggered);
            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('can be prevented from sliding', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.addEvent(carousel1, 'slide.ui.carousel', () => false);
                UI.Carousel.init(carousel1).next();
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-item-2')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('can be prevented from sliding (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                $.addEvent(carousel1, 'slide.ui.carousel', (event) => {
                    event.preventDefault();
                });
                UI.Carousel.init(carousel1).next();
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-item-2')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });
    });
});
