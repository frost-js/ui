import { expect, test } from '#test';

test.describe('Component interactions', () => {
    test('toggles a button by click and Space', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<button data-ui-toggle="button">Mute</button>');
        });

        const mute = page.getByRole('button', { name: 'Mute' });
        await mute.click();
        await expect(mute).toHaveAttribute('aria-pressed', 'true');
        await mute.press('Space');
        await expect(mute).toHaveAttribute('aria-pressed', 'false');
    });

    test('expands details by click and collapses them with Enter', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body,
                '<button data-ui-toggle="collapse" data-ui-target="#details">Details</button>' +
                '<div id="details" class="collapse">Shipping costs</div>',
            );
        });

        const details = page.getByRole('button', { name: 'Details' });
        await details.click();
        await expect(details).toHaveAttribute('aria-expanded', 'true');
        await expect(page.getByText('Shipping costs')).toBeVisible();
        await details.press('Enter');
        await expect(details).toHaveAttribute('aria-expanded', 'false');
        await expect(page.getByText('Shipping costs')).toBeHidden();
    });

    for (const type of ['modal', 'offcanvas']) {
        test(`opens the ${type} by click and dismisses it with Escape under reduced motion`, async ({ page }) => {
            await page.evaluate((type) => {
                const content = '<button>Save</button>';
                $.setHtml(document.body,
                    `<button data-ui-toggle="${type}" data-ui-target="#settings">Open settings</button>` +
                    `<div id="settings" class="${type}" role="dialog" aria-label="Settings" tabindex="-1">` +
                    (type === 'modal' ? `<div class="modal-dialog">${content}</div>` : content) +
                    '</div>',
                );
            }, type);

            const settings = page.getByRole('dialog', { name: 'Settings' });
            await page.getByRole('button', { name: 'Open settings' }).click();
            await expect(settings).toHaveAttribute('aria-modal', 'true');
            await settings.press('Escape');
            await expect(settings).toBeHidden();
        });
    }

    test('switches tabs by click and moves focus back with the arrow key', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body,
                '<div class="nav nav-tabs" role="tablist">' +
                '<a class="nav-link active" role="tab" href="#one" data-ui-toggle="tab">Profile</a>' +
                '<a class="nav-link" role="tab" href="#two" data-ui-toggle="tab">Billing</a></div>' +
                '<div class="tab-content"><div class="tab-pane active show" id="one">Display name</div>' +
                '<div class="tab-pane" id="two">Payment method</div></div>',
            );
        });

        const billing = page.getByRole('tab', { name: 'Billing' });
        await billing.click();
        await expect(page.getByText('Payment method')).toBeVisible();
        await billing.press('ArrowLeft');
        await expect(page.getByRole('tab', { name: 'Profile', selected: true })).toBeFocused();
        await expect(page.getByText('Display name')).toBeVisible();
        await expect(page.getByText('Payment method')).toBeHidden();
    });

    test('advances the carousel by click and returns with the arrow key', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body,
                '<div class="carousel"><div class="carousel-inner">' +
                '<div class="carousel-item active">First slide</div>' +
                '<div class="carousel-item">Second slide</div></div>' +
                '<button data-ui-slide="next">Next</button></div>',
            );
        });

        const next = page.getByRole('button', { name: 'Next' });
        await next.click();
        await expect(page.getByText('First slide')).toBeHidden();
        await expect(page.getByText('Second slide')).toBeVisible();
        await next.press('ArrowLeft');
        await expect(page.getByText('Second slide')).toBeHidden();
        await expect(page.getByText('First slide')).toBeVisible();
    });

    for (const type of ['alert', 'toast']) {
        test(`dismisses the ${type} with Enter`, async ({ page }) => {
            await page.evaluate((type) => {
                $.setHtml(document.body,
                    `<div class="${type} show">Saved<button data-ui-dismiss="${type}">Dismiss</button></div>`,
                );
            }, type);

            const dismiss = page.getByRole('button', { name: 'Dismiss' });
            await expect(dismiss).toBeVisible();
            await dismiss.press('Enter');
            await expect(dismiss).toBeHidden();
        });
    }

    test('opens a popover by click and closes it with Enter', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<button>Help</button>');
            UI.Popover.init($.findOne('button'), { content: 'More information' });
        });

        const help = page.getByRole('button', { name: 'Help' });
        await help.click();
        await expect(page.getByRole('tooltip')).toContainText('More information');
        await help.press('Enter');
        await expect(page.getByRole('tooltip')).toBeHidden();
    });

    test('shows the same tooltip on hover and keyboard focus', async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<button>Start</button><button title="More information">Help</button>');
            UI.Tooltip.init($.findOne('[title]'));
        });

        const help = page.getByRole('button', { name: 'Help' });
        const start = page.getByRole('button', { name: 'Start' });
        const tooltip = page.getByRole('tooltip');
        await help.hover();
        await expect(tooltip).toContainText('More information');
        await start.hover();
        await expect(tooltip).toBeHidden();
        await start.press('Tab');
        await expect(help).toBeFocused();
        await expect(tooltip).toContainText('More information');
        await help.press('Shift+Tab');
        await expect(tooltip).toBeHidden();
    });
});
