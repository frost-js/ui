import { expect, test } from '#test';
import { setupDropdown } from '../../setup/dropdown.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Dropdown', () => {
    test.beforeEach(setupDropdown);

    test.describe('autoClose option', () => {
        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                    UI.Dropdown.init(dropdownToggle1, { autoClose: false }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#dropdown-toggle-1')
                        .dropdown({ autoClose: false })
                        .show();
                },
            },
        ]) {
            test(`works with auto close option (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

                await page.locator('body').dispatchEvent('click');

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown1')).toBeVisible();
            });
        }

        test('works with auto close option (data-ui-auto-close)', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.setDataset(dropdownToggle1, { uiAutoClose: false });
                UI.Dropdown.init(dropdownToggle1).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('hides on document click with auto close outside', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1, { autoClose: 'outside' }).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('does not hide on document click with auto close inside', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1, { autoClose: 'inside' }).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });

        test('hides on menu click with auto close inside', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1, { autoClose: 'inside' }).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('#dropdown1').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'false');
            await expect(page.locator('#dropdown1')).toBeHidden();
        });

        test('does not hide on menu click with auto close outside', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                UI.Dropdown.init(dropdownToggle1, { autoClose: 'outside' }).show();
            });
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');

            await page.locator('#dropdown1').dispatchEvent('click');

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown1')).toBeVisible();
        });
    });

    test.describe('display option', () => {
        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                    UI.Dropdown.init(dropdownToggle1, { display: 'static' }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#dropdown-toggle-1')
                        .dropdown({ display: 'static' })
                        .show();
                },
            },
        ]) {
            test(`works with static display option (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
                await expect(page.locator('#dropdown-toggle-1')).not.toHaveAttribute('data-ui-placement');
                await expect(page.locator('#dropdown1')).toBeVisible();
                await expect(page.locator('#dropdown1')).not.toHaveAttribute('data-ui-placement');
                expect(await page.locator('#dropdown1').evaluate((node) => node.style.cssText)).toBe('');
            });
        }

        test('works with static display option (data-ui-display)', async ({ page }) => {
            await page.evaluate(() => {
                const dropdownToggle1 = $.findOne('#dropdown-toggle-1');
                $.setDataset(dropdownToggle1, { uiDisplay: 'static' });
                UI.Dropdown.init(dropdownToggle1).show();
            });

            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('data-ui-display', 'static');
            await expect(page.locator('#dropdown-toggle-1')).toHaveAttribute('aria-expanded', 'true');
            await expect(page.locator('#dropdown-toggle-1')).not.toHaveAttribute('data-ui-placement');
            await expect(page.locator('#dropdown1')).toBeVisible();
            await expect(page.locator('#dropdown1')).not.toHaveAttribute('data-ui-placement');
            expect(await page.locator('#dropdown1').evaluate((node) => node.style.cssText)).toBe('');
        });
    });
});
