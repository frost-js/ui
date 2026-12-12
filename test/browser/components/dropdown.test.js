import { expect, test } from '#test';
import { advanceClock } from '../../setup/browser.js';
import { setupDropdown } from '../../setup/dropdown.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Dropdown', () => {
    test.beforeEach(setupDropdown);

    test.describe('#init', () => {
        for (const { name, init } of [
            {
                name: 'class',
                init: (selector) => UI.Dropdown.init($.findOne(selector)),
            },
            {
                name: 'QuerySet',
                init: (selector) => $(selector).dropdown(),
            },
        ]) {
            test(`creates a dropdown (${name})`, async ({ page }) => {
                const instance = await page.evaluateHandle(init, '#dropdown-toggle-1');

                expect(await instance.evaluate((value) => value instanceof UI.Dropdown)).toBe(true);
                expect(await page.evaluate(() =>
                    $.getData('#dropdown-toggle-1', 'dropdown') instanceof UI.Dropdown)).toBe(true);
            });
        }

        test('creates a dropdown (data-ui-toggle)', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();

            expect(await page.evaluate(() =>
                $.getData('#dropdown-toggle-1', 'dropdown') instanceof UI.Dropdown)).toBe(true);
        });

        test.describe('failed initialization', () => {
            test('cleans up registration when constructor initialization throws', async ({ page }) => {
                const state = await page.evaluate(() => {
                    const node = $.findOne('#dropdown-toggle-1');
                    const html = $.getHtml(document.body);
                    let name = null;

                    try {
                        UI.Dropdown.init(node, { reference: '[' });
                    } catch (error) {
                        name = error.name;
                    }

                    const registered = $.hasData(node, UI.Dropdown.DATA_KEY);
                    const unchanged = $.getHtml(document.body) === html;
                    const instance = UI.Dropdown.init(node);
                    const retried = instance instanceof UI.Dropdown;
                    instance.dispose();

                    return { name, registered, unchanged, retried };
                });

                expect(state).toEqual({
                    name: 'SyntaxError',
                    registered: false,
                    unchanged: true,
                    retried: true,
                });
            });
        });
    });

    test.describe('#dispose', () => {
        test.use({ mockClock: true });

        for (const { name, dispose } of [
            {
                name: 'class',
                dispose: (selector) => {
                    UI.Dropdown.init($.findOne(selector)).dispose();
                },
            },
            {
                name: 'QuerySet',
                dispose: (selector) => {
                    $(selector).dropdown('dispose');
                },
            },
        ]) {
            test(`removes the dropdown (${name})`, async ({ page }) => {
                await page.evaluate(dispose, '#dropdown-toggle-1');

                expect(await page.evaluate(() => $.hasData('#dropdown-toggle-1', 'dropdown'))).toBe(false);
            });
        }

        test('settles showing on disposal without a late event', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                window.dropdownShownEventTriggered = false;

                $.addEvent(dropdownToggle1, 'shown.ui.dropdown', () => {
                    window.dropdownShownEventTriggered = true;
                });

                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.show();
                dropdown.dispose();
            });
            await advanceClock(page, 1000);

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeVisible();
            expect(await page.evaluate(() => window.dropdownShownEventTriggered)).toBe(false);
            expect(await page.evaluate(() => $.hasData('#dropdown-toggle-1', 'dropdown'))).toBe(false);
        });

        test('settles hiding on disposal without a late event', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                window.dropdownHiddenEventTriggered = false;

                $.addEvent(dropdownToggle1, 'hidden.ui.dropdown', () => {
                    window.dropdownHiddenEventTriggered = true;
                });

                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.hide();
                dropdown.dispose();
            });
            await advanceClock(page, 1000);

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeHidden();
            expect(await page.evaluate(() => window.dropdownHiddenEventTriggered)).toBe(false);
            expect(await page.evaluate(() => $.hasData('#dropdown-toggle-1', 'dropdown'))).toBe(false);
        });
    });

    test.describe('#show', () => {
        for (const { name, show } of [
            {
                name: 'class',
                show: (selector) => {
                    UI.Dropdown.init($.findOne(selector)).show();
                },
            },
            {
                name: 'QuerySet',
                show: (selector) => {
                    $(selector).dropdown('show');
                },
            },
        ]) {
            test(`shows the dropdown (${name})`, async ({ page }) => {
                await page.evaluate(show, '#dropdown-toggle-1');

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('data-ui-placement', 'bottom');
                await expect(page.locator('#dropdown1')).toHaveClass(/\bshow\b/);
                await expect(page.locator('#dropdown1')).toBeVisible();
                await expect(page.locator('#dropdown1')).toHaveAttribute('data-ui-placement', 'bottom');
                await expect(page.locator('#dropdown1')).toHaveCSS('position', 'absolute');
                await expect(page.locator('#dropdown2')).toBeHidden();
            });
        }

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.show();
                dropdown.show();
                dropdown.show();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('can be called on a shown dropdown', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });

            await expect(page.locator('#dropdown1')).toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('shows without a transition class', async ({ page }) => {
            await page.evaluate(() => {
                const dropdown1 = $.findOne('#dropdown1');
                $.removeClass(dropdown1, 'fade');
                UI.Dropdown.init($.findOne('#dropdown-toggle-1')).show();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('shows when the transition is canceled', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown1 = $.findOne('#dropdown1');
                UI.Dropdown.init(dropdownToggle1).show();
                const transition = dropdown1.getAnimations()
                .find((animation) => animation instanceof CSSTransition);
                transition.cancel();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('rolls back a failed Popper initialization and allows showing again', async ({ page }) => {
            await page.evaluate(() => {
                $.findOne('#dropdown1').style.setProperty('position', 'relative', 'important');
                UI.Dropdown.init($.findOne('#dropdown-toggle-1'));
            });

            const held = await page.evaluateHandle(() => $.setStyleLock('#dropdown1', 'position', 'fixed'));

            await expect(page.evaluate(() => UI.Dropdown.init($.findOne('#dropdown-toggle-1')).show()))
                .rejects.toThrow('CSS property "position" is already locked.');

            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toHaveJSProperty('style.position', 'fixed');
            expect(await page.evaluate(() => $.hasData('#dropdown1', 'popper'))).toBe(false);

            await held.evaluate((release) => release());

            await expect(page.locator('#dropdown1')).toHaveJSProperty('style.position', 'relative');

            await page.evaluate(() => UI.Dropdown.init($.findOne('#dropdown-toggle-1')).show());

            await expect(page.locator('#dropdown1')).toBeVisible();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => UI.Dropdown.init($.findOne('#dropdown-toggle-1')).hide());

            await expect(page.locator('#dropdown1')).toBeHidden();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toHaveJSProperty('style.position', 'relative');
            expect(await page.locator('#dropdown1').evaluate((node) => node.style.getPropertyPriority('position'))).toBe('important');
        });
    });

    const setupHide = async ({ page }) => {
        await page.evaluate(() => {
            const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
            UI.Dropdown.init(dropdownToggle1).show();
        });
        await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
    };

    test.describe('#hide', () => {
        test.beforeEach(setupHide);

        for (const { name, hide } of [
            {
                name: 'class',
                hide: (selector) => {
                    UI.Dropdown.init($.findOne(selector)).hide();
                },
            },
            {
                name: 'QuerySet',
                hide: (selector) => {
                    $(selector).dropdown('hide');
                },
            },
        ]) {
            test(`hides the dropdown (${name})`, async ({ page }) => {
                await page.evaluate(hide, '#dropdown-toggle-1');

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown-toggle-1')).not.toHaveAttribute('data-ui-placement');
                await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
                await expect(page.locator('#dropdown1')).toBeHidden();
                await expect(page.locator('#dropdown1')).not.toHaveAttribute('data-ui-placement');
            });
        }

        test('does not remove the dropdown after hiding', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).hide();
            });
            await expect(page.locator('#dropdown1')).toBeHidden();

            expect(await page.evaluate(() =>
                $.getData('#dropdown-toggle-1', 'dropdown') instanceof UI.Dropdown)).toBe(true);
        });

        test('can be called multiple times', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.hide();
                dropdown.hide();
                dropdown.hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('can be called on a hidden dropdown', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).hide();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('hides without a transition class', async ({ page }) => {
            await page.evaluate(() => {
                const dropdown1 = $.findOne('#dropdown1');
                $.removeClass(dropdown1, 'fade');
                UI.Dropdown.init($.findOne('#dropdown-toggle-1')).hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('hides when the transition is canceled', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown1 = $.findOne('#dropdown1');
                UI.Dropdown.init(dropdownToggle1).hide();
                const transition = dropdown1.getAnimations()
                .find((animation) => animation instanceof CSSTransition);
                transition.cancel();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeHidden();
        });
    });

    test.describe('#toggle', () => {
        test('shows the dropdown', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).toggle();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('shows and hides the dropdown (data-ui-toggle)', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('#dropdown-toggle-1').click();

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('ignores repeated calls while showing', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.toggle();
                dropdown.toggle();
                dropdown.toggle();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('ignores repeated calls while hiding', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                const dropdown = UI.Dropdown.init(dropdownToggle1);
                dropdown.toggle();
                dropdown.toggle();
                dropdown.toggle();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });
    });

    test.describe('QuerySet', () => {
        test.describe('#init', () => {
            test('creates multiple dropdowns', async ({ page }) => {
                expect(await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown();
                    return $.find('[data-ui-toggle="dropdown"]').every((node) =>
                        $.getData(node, 'dropdown') instanceof UI.Dropdown,
                    );
                })).toBe(true);
            });
        });

        test.describe('#dispose', () => {
            test.use({ mockClock: true });

            test('removes multiple dropdowns', async ({ page }) => {
                expect(await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown('dispose');
                    return $.find('[data-ui-toggle="dropdown"]').some((node) =>
                        $.hasData(node, 'dropdown'),
                    );
                })).toBe(false);
            });
        });

        test.describe('#show', () => {
            test('shows multiple dropdowns', async ({ page }) => {
                await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown('show');
                });

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown-toggle-2')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown1')).toBeVisible();
                await expect(page.locator('#dropdown2')).toBeVisible();
            });
        });

        test.describe('#hide', () => {
            test.beforeEach(setupHide);

            test('hides multiple dropdowns', async ({ page }) => {
                await page.evaluate(() => {
                    $('#dropdown-toggle-2').dropdown('show');
                });
                await expect(page.locator('#dropdown-toggle-2')).toHaveAttribute('aria-expanded', 'true');

                await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown('hide');
                });

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown-toggle-2')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown1')).toBeHidden();
                await expect(page.locator('#dropdown2')).toBeHidden();
            });
        });

        test.describe('#toggle', () => {
            test('shows and hides the dropdown', async ({ page }) => {
                await page.evaluate(() => {
                    $('#dropdown-toggle-1').dropdown('toggle');
                });
                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

                await page.evaluate(() => {
                    $('#dropdown-toggle-1').dropdown('toggle');
                });

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown1')).toBeHidden();
            });

            test('shows and hides multiple dropdowns', async ({ page }) => {
                await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown('toggle');
                });
                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown-toggle-2')).toHaveAttribute('aria-expanded', 'true');

                await page.evaluate(() => {
                    $('[data-ui-toggle="dropdown"]').dropdown('toggle');
                });

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown-toggle-2')).toHaveAttribute('aria-expanded', 'false');
                await expect(page.locator('#dropdown1')).toBeHidden();
                await expect(page.locator('#dropdown2')).toBeHidden();
            });
        });
    });
});
