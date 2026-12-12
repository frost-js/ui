import { expect, test } from '#test';
import { setupDropdown } from '../../setup/dropdown.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Dropdown', () => {
    test.beforeEach(setupDropdown);

    test.describe('events', () => {
        test('triggers show event', async ({ page }) => {
            const eventTriggered = await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                let triggered = false;

                $.addEvent(dropdownToggle1, 'show.ui.dropdown', () => {
                    triggered = true;
                });
                UI.Dropdown.init(dropdownToggle1).show();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers shown event', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                window.dropdownShownEventTriggered = false;

                $.addEvent(dropdownToggle1, 'shown.ui.dropdown', () => {
                    window.dropdownShownEventTriggered = true;
                });
                UI.Dropdown.init(dropdownToggle1).show();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            expect(await page.evaluate(() => window.dropdownShownEventTriggered)).toBe(true);
        });

        test('triggers hide event', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            const eventTriggered = await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                let triggered = false;

                $.addEvent(dropdownToggle1, 'hide.ui.dropdown', () => {
                    triggered = true;
                });
                UI.Dropdown.init(dropdownToggle1).hide();

                return triggered;
            });

            expect(eventTriggered).toBe(true);
        });

        test('triggers hidden event', async ({ page }) => {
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
                UI.Dropdown.init(dropdownToggle1).hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            expect(await page.evaluate(() => window.dropdownHiddenEventTriggered)).toBe(true);
        });

        test('triggers show events when toggled', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                window.dropdownShowEventTriggered = false;
                window.dropdownShownEventTriggered = false;

                $.addEvent(dropdownToggle1, 'show.ui.dropdown', () => {
                    window.dropdownShowEventTriggered = true;
                });
                $.addEvent(dropdownToggle1, 'shown.ui.dropdown', () => {
                    window.dropdownShownEventTriggered = true;
                });
                UI.Dropdown.init(dropdownToggle1).toggle();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            expect(await page.evaluate(() => window.dropdownShowEventTriggered)).toBe(true);
            expect(await page.evaluate(() => window.dropdownShownEventTriggered)).toBe(true);
        });

        test('triggers hide events when toggled', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                window.dropdownHideEventTriggered = false;
                window.dropdownHiddenEventTriggered = false;

                $.addEvent(dropdownToggle1, 'hide.ui.dropdown', () => {
                    window.dropdownHideEventTriggered = true;
                });
                $.addEvent(dropdownToggle1, 'hidden.ui.dropdown', () => {
                    window.dropdownHiddenEventTriggered = true;
                });
                UI.Dropdown.init(dropdownToggle1).toggle();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            expect(await page.evaluate(() => window.dropdownHideEventTriggered)).toBe(true);
            expect(await page.evaluate(() => window.dropdownHiddenEventTriggered)).toBe(true);
        });

        test('can be prevented from showing', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.addEvent(dropdownToggle1, 'show.ui.dropdown', () => false);
                UI.Dropdown.init(dropdownToggle1).show();
            });

            await expect(page.locator('#dropdown-toggle-1')).not.toHaveAttribute('aria-expanded');
            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('can be prevented from showing (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.addEvent(dropdownToggle1, 'show.ui.dropdown', (event) => {
                    event.preventDefault();
                });
                UI.Dropdown.init(dropdownToggle1).show();
            });

            await expect(page.locator('#dropdown-toggle-1')).not.toHaveAttribute('aria-expanded');
            await expect(page.locator('#dropdown1')).not.toHaveClass(/\bshow\b/);
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('can be prevented from hiding', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.addEvent(dropdownToggle1, 'hide.ui.dropdown', () => false);
                UI.Dropdown.init(dropdownToggle1).hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('can be prevented from hiding (prevent default)', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.addEvent(dropdownToggle1, 'hide.ui.dropdown', (event) => {
                    event.preventDefault();
                });
                UI.Dropdown.init(dropdownToggle1).hide();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });
    });

    test.describe('user events', () => {
        test('shows the dropdown on down arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').focus();
            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('shows the dropdown on up arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').focus();
            await page.keyboard.press('ArrowUp');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('hides the dropdown on document click', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('does not hide the dropdown on child form click', async ({ page }) => {
            await page.evaluate(() => {
                const form = $.create('form', {
                    attributes: {
                        id: 'form1',
                    },
                });
                $.append('#dropdown1', form);
            });
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('#form1').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('hides the dropdown on escape', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.keyboard.press('Escape');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('hides the dropdown on tab', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('body').dispatchEvent('keyup', { code: 'Tab' });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('focuses the first item on down arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').focus();
            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-1-item-1')).toBeFocused();
        });

        test('focuses the first item on up arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').focus();
            await page.keyboard.press('ArrowUp');

            await expect(page.locator('#dropdown-1-item-1')).toBeFocused();
        });

        test('focuses the first enabled item on arrow key', async ({ page }) => {
            await page.evaluate(() => {
                const item1 = $.findOne('#dropdown-1-item-1');
                $.setAttribute(item1, { disabled: true });
            });
            await page.locator('#dropdown-toggle-1').focus();
            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-1-item-2')).toBeFocused();
        });

        test('focuses the next item on down arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await page.locator('#dropdown-1-item-2').focus();

            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-1-item-3')).toBeFocused();
        });

        test('focuses the next item on up arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await page.locator('#dropdown-1-item-2').focus();

            await page.keyboard.press('ArrowUp');

            await expect(page.locator('#dropdown-1-item-1')).toBeFocused();
        });

        test('skips dividers and disabled items with arrow keys', async ({ page }) => {
            await page.evaluate(() => {
                const item2 = $.findOne('#dropdown-1-item-2');
                const divider = $.create('hr', { class: 'dropdown-divider' });

                $.addClass(item2, 'disabled');
                $.before(item2, divider);
            });
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await page.locator('#dropdown-1-item-1').focus();

            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-1-item-3')).toBeFocused();

            await page.keyboard.press('ArrowUp');

            await expect(page.locator('#dropdown-1-item-1')).toBeFocused();
        });

        test('maintains focus on last item on down arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await page.locator('#dropdown-1-item-3').focus();

            await page.keyboard.press('ArrowDown');

            await expect(page.locator('#dropdown-1-item-3')).toBeFocused();
        });

        test('maintains focus on first item on up arrow', async ({ page }) => {
            await page.locator('#dropdown-toggle-1').click();
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await page.locator('#dropdown-1-item-1').focus();

            await page.keyboard.press('ArrowUp');

            await expect(page.locator('#dropdown-1-item-1')).toBeFocused();
        });
    });
});
