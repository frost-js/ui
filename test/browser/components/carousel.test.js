import { expect, test } from '#test';
import { advanceClock } from '../../setup/browser.js';
import { setupCarousel } from '../../setup/carousel.js';
import { expectStyles } from '../../support/assertions/styles.js';

test.use({ reducedMotion: 'no-preference' });

test.use({ mockClock: true });

test.describe('Carousel', () => {
    test.beforeEach(setupCarousel);

    test.describe('#init', () => {
        for (const { name, init } of [
            {
                name: 'class',
                init: (selector) => UI.Carousel.init($.findOne(selector)),
            },
            {
                name: 'QuerySet',
                init: (selector) => $(selector).carousel(),
            },
        ]) {
            test(`creates a carousel (${name})`, async ({ page }) => {
                const instance = await page.evaluateHandle(init, '#carousel1');

                expect(await instance.evaluate((value) => value instanceof UI.Carousel)).toBe(true);
                expect(await page.evaluate(() =>
                    $.getData('#carousel1', 'carousel') instanceof UI.Carousel)).toBe(true);
            });
        }

        test.describe('failed initialization', () => {
            test('cleans up registration when constructor initialization throws', async ({ page }) => {
                const state = await page.evaluate(() => {
                    const node = $.findOne('#carousel1');
                    const html = $.getHtml(document.body);
                    let name = null;

                    try {
                        UI.Carousel.init(node, { ride: 'carousel', interval: Symbol('interval') });
                    } catch (error) {
                        name = error.name;
                    }

                    const registered = $.hasData(node, UI.Carousel.DATA_KEY);
                    const unchanged = $.getHtml(document.body) === html;
                    const instance = UI.Carousel.init(node);
                    const retried = instance instanceof UI.Carousel;
                    instance.dispose();

                    return { name, registered, unchanged, retried };
                });

                expect(state).toEqual({
                    name: 'TypeError',
                    registered: false,
                    unchanged: true,
                    retried: true,
                });
            });
        });
    });

    test.describe('#dispose', () => {
        for (const { name, dispose } of [
            {
                name: 'class',
                dispose: (selector) => {
                    UI.Carousel.init($.findOne(selector)).dispose();
                },
            },
            {
                name: 'QuerySet',
                dispose: (selector) => {
                    $(selector).carousel('dispose');
                },
            },
        ]) {
            test(`removes the carousel (${name})`, async ({ page }) => {
                await page.evaluate(dispose, '#carousel1');

                expect(await page.evaluate(() => $.hasData('#carousel1', 'carousel'))).toBe(false);
            });
        }

        test('removes the touch swipe event', async ({ page }) => {
            const defaultPrevented = await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).dispose();

                const event = new Event('touchstart', {
                    bubbles: true,
                    cancelable: true,
                });
                Object.defineProperty(event, 'touches', {
                    value: [{ pageX: 400, pageY: 0 }],
                });
                carousel1.dispatchEvent(event);

                return event.defaultPrevented;
            });

            expect(defaultPrevented).toBe(false);
        });

        test('preserves consumer interaction and removal listeners', async ({ page }) => {
            const events = await page.evaluate(() => {
                const node = $.findOne('#carousel1');
                const types = ['keydown', 'mouseenter', 'mouseleave', 'mousedown', 'touchstart', 'remove'];
                const names = types.map((type) => `${type}.ui.carousel`).join(' ');
                const events = [];
                $.addEvent(node, names, (event) => events.push(`before:${event.type}`));

                const instance = UI.Carousel.init(node);
                $.addEvent(node, names, (event) => events.push(`after:${event.type}`));
                instance.dispose();
                instance.dispose();
                $.triggerEvent(node, names);
                return events;
            });

            expect(events).toEqual(['keydown', 'mouseenter', 'mouseleave', 'mousedown', 'touchstart', 'remove']
                .flatMap((type) => [`before:${type}`, `after:${type}`]));
        });

        test('settles the active slide on disposal without a late event', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                window.carouselSlidEventTriggered = false;

                $.addEvent(carousel1, 'slid.ui.carousel', () => {
                    window.carouselSlidEventTriggered = true;
                });

                const carousel = UI.Carousel.init(carousel1);
                carousel.show(1);
                carousel.dispose();
            });
            await advanceClock(page, 1000);

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            expect(await page.evaluate(() => window.carouselSlidEventTriggered)).toBe(false);
            expect(await page.evaluate(() => $.hasData('#carousel1', 'carousel'))).toBe(false);
        });

        test('restores drag styles when disposed during swipe completion', async ({ page }) => {
            await page.evaluate(async () => {
                const node = $.findOne('#carousel1');
                node.style.setProperty('--ui-carousel-transition-scale', '.75', 'important');

                const carousel = UI.Carousel.init(node);
                const width = $.width(node);

                node.dispatchEvent(new MouseEvent('mousedown', { clientX: width / 2 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: width * .3 }));
                await Promise.resolve();

                window.dispatchEvent(new MouseEvent('mouseup'));
                await Promise.resolve();

                carousel.dispose();
            });
            await advanceClock(page, 1000);

            await expect(page.locator('#carousel1')).not.toHaveClass(/\bcarousel-dragging\b/);
            await expect(page.locator('#carousel-1-item-2')).toHaveClass('carousel-item active');
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass('active');
            await expectStyles(page, [
                {
                    selectors: ['#carousel-1-item-1', '#carousel-1-item-2', '#carousel-1-item-3'],
                    styles: {
                        transform: '',
                        display: '',
                    },
                },
            ]);
            expect(await page.evaluate(() => $.hasData('#carousel1', 'carousel'))).toBe(false);
            expect(await page.locator('#carousel1').evaluate((node) => node.style.getPropertyValue('--ui-carousel-transition-scale'))).toBe('.75');
            expect(await page.locator('#carousel1').evaluate((node) => node.style.getPropertyPriority('--ui-carousel-transition-scale'))).toBe('important');
        });
    });

    test.describe('#cycle', () => {
        for (const { name, cycle } of [
            {
                name: 'class',
                cycle: (selector) => {
                    UI.Carousel.init($.findOne(selector)).cycle();
                },
            },
            {
                name: 'QuerySet',
                cycle: (selector) => {
                    $(selector).carousel('cycle');
                },
            },
        ]) {
            test(`shows the next item (${name})`, async ({ page }) => {
                await page.evaluate(cycle, '#carousel1');

                await expect(page.locator('#carousel-1-item-1')).not.toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).not.toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            });
        }

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                carousel.cycle();
                carousel.cycle();
                carousel.cycle();
            });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('wraps around to first item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).cycle();
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-item-3')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('#pause', () => {
        for (const { name, pause, cycle } of [
            {
                name: 'class',
                pause: (selector) => UI.Carousel.init($.findOne(selector)).pause(),
                cycle: (selector) => UI.Carousel.init($.findOne(selector)).cycle(),
            },
            {
                name: 'QuerySet',
                pause: (selector) => $(selector).carousel('pause'),
                cycle: (selector) => $(selector).carousel('cycle'),
            },
        ]) {
            test(`stays paused through transitions and hover until resumed (${name})`, async ({ page }) => {
                await page.evaluate(() => UI.Carousel.init($.findOne('#carousel1'), {
                    interval: 200,
                    ride: 'carousel',
                }));
                await page.evaluate(pause, '#carousel1');
                await advanceClock(page, 1000);

                await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);

                await page.evaluate(() => UI.Carousel.init($.findOne('#carousel1')).next());

                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);

                await page.locator('#carousel1').dispatchEvent('mouseenter');
                await page.locator('#carousel1').dispatchEvent('mouseleave');
                await advanceClock(page, 1000);

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);

                await page.evaluate(cycle, '#carousel1');

                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

                await advanceClock(page, 200);

                await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
            });
        }
    });

    test.describe('#show', () => {
        for (const { name, show } of [
            {
                name: 'class',
                show: ([selector, ...args]) => {
                    UI.Carousel.init($.findOne(selector)).show(...args);
                },
            },
            {
                name: 'QuerySet',
                show: ([selector, ...args]) => {
                    $(selector).carousel('show', ...args);
                },
            },
        ]) {
            test(`shows a specified item (${name})`, async ({ page }) => {
                await page.evaluate(show, ['#carousel1', 2]);

                await expect(page.locator('#carousel-1-item-1')).not.toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-0')).not.toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });

            for (const { label, index } of [
                { label: 'numeric suffix', index: '1slide' },
                { label: 'fractional index', index: '1.9' },
                { label: 'hexadecimal index', index: '0x1' },
            ]) {
                test(`parses string indices (${name}, ${label})`, async ({ page }) => {
                    await page.evaluate(show, ['#carousel1', index]);

                    await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                    await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                });
            }
        }

        test('shows a specified item (data-ui-slide-to)', async ({ page }) => {
            await page.locator('#carousel-1-slide-2').click();

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('can be called on current item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(0);
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('can be called with invalid item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(3);
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('can be called with non-numeric item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show('invalid');
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                carousel.show(1);
                carousel.show(1);
                carousel.show(1);
            });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('#slide', () => {
        for (const { name, slide } of [
            {
                name: 'class',
                slide: ([selector, ...args]) => {
                    UI.Carousel.init($.findOne(selector)).slide(...args);
                },
            },
            {
                name: 'QuerySet',
                slide: ([selector, ...args]) => {
                    $(selector).carousel('slide', ...args);
                },
            },
        ]) {
            test(`slides forwards (${name})`, async ({ page }) => {
                await page.evaluate(slide, ['#carousel1', 1]);

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            });

            test(`slides backwards (${name})`, async ({ page }) => {
                await page.evaluate(slide, ['#carousel1', -1]);

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });
        }

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                carousel.slide(1);
                carousel.slide(1);
                carousel.slide(1);
            });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('wraps around to first item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(2);
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);

            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).slide(1);
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('wraps around to last item', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).slide(-1);
            });

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('#next', () => {
        for (const { name, next } of [
            {
                name: 'class',
                next: (selector) => {
                    UI.Carousel.init($.findOne(selector)).next();
                },
            },
            {
                name: 'QuerySet',
                next: (selector) => {
                    $(selector).carousel('next');
                },
            },
        ]) {
            test(`shows the next item (${name})`, async ({ page }) => {
                await page.evaluate(next, '#carousel1');

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            });
        }

        test('shows the next item (data-ui-slide)', async ({ page }) => {
            await page.locator('#carousel-1-next').click();

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                carousel.next();
                carousel.next();
                carousel.next();
            });

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('#prev', () => {
        for (const { name, prev } of [
            {
                name: 'class',
                prev: (selector) => {
                    UI.Carousel.init($.findOne(selector)).prev();
                },
            },
            {
                name: 'QuerySet',
                prev: (selector) => {
                    $(selector).carousel('prev');
                },
            },
        ]) {
            test(`shows the previous item (${name})`, async ({ page }) => {
                await page.evaluate(prev, '#carousel1');

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            });
        }

        test('shows the previous item (data-ui-slide)', async ({ page }) => {
            await page.locator('#carousel-1-prev').click();

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                const carousel = UI.Carousel.init(carousel1);
                carousel.prev();
                carousel.prev();
                carousel.prev();
            });

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('cycle', () => {
        test('starts cycling (cycle)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).cycle();
            });
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('starts cycling (show)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).show(1);
            });
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('starts cycling (slide)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).slide(1);
            });
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('starts cycling (next)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).next();
            });
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('starts cycling (prev)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).prev();
            });
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-1')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).toHaveClass(/\bactive\b/);
        });

        test('starts cycling (swipe)', async ({ page }) => {
            await page.evaluate(() => {
                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1);
                carousel1.dispatchEvent(new MouseEvent('mousedown', { clientX: 400 }));
                window.dispatchEvent(new MouseEvent('mousemove', { clientX: 250 }));
            });
            await page.evaluate(() => {
                window.dispatchEvent(new MouseEvent('mouseup'));
                const carousel1 = $.findOne('#carousel1');
                carousel1.dispatchEvent(new MouseEvent('mouseleave'));
            });
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
        });

        test('continues cycling after the document becomes visible', async ({ page }) => {
            await page.evaluate(() => {
                Object.defineProperty(document, 'visibilityState', {
                    configurable: true,
                    value: 'hidden',
                });

                const carousel1 = $.findOne('#carousel1');
                UI.Carousel.init(carousel1).cycle();
            });
            await page.evaluate(() => {
                Object.defineProperty(document, 'visibilityState', {
                    configurable: true,
                    value: 'visible',
                });
            });
            await advanceClock(page, 5000);

            await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-item-1')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-0')).not.toHaveClass(/\bactive\b/);
            await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
        });
    });

    test.describe('transition duration', () => {
        test('preserves a custom CSS transition duration', async ({ page }) => {
            await page.locator('#carousel1').evaluate((node) => {
                $.setStyle(node, { '--ui-carousel-transition-duration': '200ms' });
                UI.Carousel.init(node);
            });

            await expect(page.locator('#carousel-1-item-1')).toHaveCSS('transition-duration', '0.2s');
        });
    });

    test.describe('QuerySet', () => {
        test.describe('#init', () => {
            test('creates multiple carousels', async ({ page }) => {
                expect(await page.evaluate(() => {
                    $('.carousel').carousel();
                    return $.find('.carousel').every((node) =>
                        $.getData(node, 'carousel') instanceof UI.Carousel,
                    );
                })).toBe(true);
            });
        });

        test.describe('#dispose', () => {
            test('removes multiple carousels', async ({ page }) => {
                expect(await page.evaluate(() => {
                    $('.carousel').carousel('dispose');
                    return $.find('.carousel').some((node) => $.hasData(node, 'carousel'));
                })).toBe(false);
            });
        });

        test.describe('#cycle', () => {
            test('shows the next item for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('cycle');
                });

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-1')).toHaveClass(/\bactive\b/);
            });
        });

        test.describe('#show', () => {
            test('shows a specified item for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('show', 2);
                });

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-2')).toHaveClass(/\bactive\b/);
            });
        });

        test.describe('#slide', () => {
            test('slides forwards for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('slide', 1);
                });

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-1')).toHaveClass(/\bactive\b/);
            });

            test('slides backwards for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('slide', -1);
                });

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-2')).toHaveClass(/\bactive\b/);
            });
        });

        test.describe('#next', () => {
            test('shows the next item for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('next');
                });

                await expect(page.locator('#carousel-1-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-1')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-1')).toHaveClass(/\bactive\b/);
            });
        });

        test.describe('#prev', () => {
            test('shows the previous item for multiple carousels', async ({ page }) => {
                await page.evaluate(() => {
                    $('.carousel').carousel('prev');
                });

                await expect(page.locator('#carousel-1-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-item-3')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-1-slide-2')).toHaveClass(/\bactive\b/);
                await expect(page.locator('#carousel-2-slide-2')).toHaveClass(/\bactive\b/);
            });
        });
    });
});
