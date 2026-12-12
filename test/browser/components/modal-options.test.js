import { expect, test } from '#test';
import { setupModal } from '../../setup/modal.js';
import { expectStyles } from '../../support/assertions/styles.js';
import { measureScrollbarSize } from '../../support/measurements/scrollbar.js';

test.use({ reducedMotion: 'no-preference' });

test.describe('Modal', () => {
    test.beforeEach(setupModal);

    test.describe('keyboard option', () => {
        test('hides the modal on escape', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.keyboard.press('Escape');

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('#modal2')).toHaveClass('modal');
        });

        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const modal1 = $.findOne('#modal1');
                    UI.Modal.init(modal1, { keyboard: false }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#modal1')
                        .modal({ keyboard: false })
                        .show();
                },
            },
        ]) {
            test(`works with keyboard option (${name})`, async ({ page }) => {
                await page.evaluate(run);
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

                await page.keyboard.press('Escape');

                await expect(page.locator('#modal1')).toHaveClass('modal show');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('#modal2')).toHaveClass('modal');
            });
        }

        test('works with keyboard option (data-ui-keyboard)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.setDataset(modal1, { uiKeyboard: false });
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.keyboard.press('Escape');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('data-ui-keyboard', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('#modal2')).toHaveClass('modal');
        });
    });

    test.describe('show option', () => {
        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const modal1 = $.findOne('#modal1');
                    UI.Modal.init(modal1, { show: true });
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#modal1').modal({ show: true });
                },
            },
        ]) {
            test(`works with show option (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expect(page.locator('#modal1')).toHaveClass('modal show');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('.modal-backdrop')).toHaveCount(1);
            });
        }

        test('works with show option (data-ui-show)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.setDataset(modal1, { uiShow: true });
                UI.Modal.init(modal1);
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('data-ui-show', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });

        test('works without show option', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1);
            });

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-hidden');
            await expect(page.locator('#modal1')).not.toHaveAttribute('aria-modal');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });
    });

    test.describe('backdrop option', () => {
        for (const { name, run } of [
            {
                name: 'class',
                run: () => {
                    const modal1 = $.findOne('#modal1');
                    UI.Modal.init(modal1, { backdrop: false }).show();
                },
            },
            {
                name: 'QuerySet',
                run: () => {
                    $('#modal1')
                        .modal({ backdrop: false })
                        .show();
                },
            },
        ]) {
            test(`works with backdrop option (${name})`, async ({ page }) => {
                await page.evaluate(run);

                await expect(page.locator('#modal1')).toHaveClass('modal show');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
                await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
                await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
                await expect(page.locator('.modal-backdrop')).toHaveCount(0);
            });
        }

        test('works with backdrop option (data-ui-backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                $.setDataset(modal1, { uiBackdrop: false });
                UI.Modal.init(modal1).show();
            });

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('data-ui-backdrop', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('hides the modal on document click (with backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#modal-dialog-1')).not.toHaveAttribute('style');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('does not hide the modal on document click (without backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1, { backdrop: false }).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('does not hide the modal on document click (static backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1, { backdrop: 'static' }).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });

        test('does not hide the modal on document click (mousedown on dialog)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('#modal-dialog-1').dispatchEvent('mousedown');
            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });

        test('hides the modal on dialog click (mousedown on backdrop)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('.modal-backdrop').dispatchEvent('mousedown');
            await page.locator('#modal-dialog-1').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('.modal-backdrop')).toHaveCount(0);
        });

        test('does not close stacked modals on document click', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal2 = $.findOne('#modal2');
                UI.Modal.init(modal2).show();
            });
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');

            await page.locator('body').dispatchEvent('click');

            await expect(page.locator('#modal1')).toHaveClass('modal show');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');
            await expect(page.locator('#modal1')).toHaveAttribute('aria-modal', 'true');
            await expect(page.locator('#modal2')).toHaveClass('modal');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'true');
            await expect(page.locator('#modal2')).toHaveAttribute('aria-modal', 'false');
            await expect(page.locator('#modal2')).toHaveAttribute('style', '');
            await expect(page.locator('.modal-backdrop')).toHaveCount(1);
        });
    });

    test.describe('scroll padding', () => {
        test('adds scroll padding (vertical)', async ({ page }) => {
            const scrollbarSize = await measureScrollbarSize(page);
            const paddingRight = scrollbarSize ?
                `${scrollbarSize}px` :
                '';

            await page.evaluate(() => {
                $.setStyle(document.body, { height: '2000px' });
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body', '#modal-dialog-1'],
                    styles: { paddingRight },
                },
            ]);
        });

        test('does not add padding if scrollbars are hidden (vertical)', async ({ page }) => {
            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body', '#modal-dialog-1'],
                    styles: { paddingRight: '' },
                },
            ]);
        });

        test('works with existing padding (vertical)', async ({ page }) => {
            const scrollbarSize = await measureScrollbarSize(page);

            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: `${scrollbarSize + 10}px` },
                },
            ]);
        });

        test('restores scroll padding (vertical)', async ({ page }) => {
            await page.evaluate(() => {
                $.setStyle(document.body, { height: '2000px' });
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');

            await expectStyles(page, [
                {
                    selectors: ['body', '#modal-dialog-1'],
                    styles: { paddingRight: '' },
                },
            ]);
        });

        test('restores existing scroll padding to document body (vertical)', async ({ page }) => {
            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: '10px' },
                },
            ]);
        });

        test('retains scroll padding when an older modal is hidden', async ({ page }) => {
            const scrollbarSize = await measureScrollbarSize(page);

            await page.evaluate(() => {
                $.setStyle(document.body, {
                    height: '2000px',
                    paddingRight: '10px',
                });
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).show();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal2 = $.findOne('#modal2');
                UI.Modal.init(modal2).show();
            });
            await expect(page.locator('#modal2')).toHaveAttribute('aria-hidden', 'false');

            await page.evaluate(() => {
                const modal1 = $.findOne('#modal1');
                UI.Modal.init(modal1).hide();
            });
            await expect(page.locator('#modal1')).toHaveAttribute('aria-hidden', 'true');

            await expectStyles(page, [
                {
                    selectors: ['body'],
                    styles: { paddingRight: `${scrollbarSize + 10}px` },
                },
            ]);
        });
    });
});
