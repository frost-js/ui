import { expect, test } from '#test';

test.describe('Text Expand', () => {
    test.beforeEach(async ({ page }) => {
        await page.evaluate(() => {
            $.setHtml(document.body, '<textarea class="input-filled text-expand" id="input"></textarea>');
        });
    });

    test('sizes native fields without setting an inline height', async ({ page }) => {
        const input = page.locator('#input');
        test.skip(!await page.evaluate(() => CSS.supports('field-sizing', 'content')));

        await input.fill('one\ntwo\nthree\nfour');
        expect(await input.evaluate((node) => node.style.height)).toBe('');
        expect(await input.evaluate((node) => node.clientHeight)).toBe(112);

        await input.evaluate((node) => {
            node.value = '';
        });
        expect(await input.evaluate((node) => node.clientHeight)).toBe(64);
    });

    test('keeps explicit rows when expanding and shrinking through the fallback', async ({ page }) => {
        const input = page.locator('#input');
        await input.evaluate((node) => node.rows = 4);
        const initial = await input.evaluate((node) => node.clientHeight);

        await input.fill('one\ntwo\nthree\nfour\nfive\nsix');
        expect(await input.evaluate((node) => node.clientHeight)).toBeGreaterThan(initial);
        await input.fill('');
        expect(await input.evaluate((node) => node.clientHeight)).toBe(initial);
    });

    test.describe('user events', () => {
        for (const { event, label } of [
            { event: 'change', label: 'change' },
            { event: 'input', label: 'user input' },
        ]) {
            test(`expands on ${label}`, async ({ page }) => {
                await page.evaluate((event) => {
                    $.setValue('#input', new Array(5).fill('').join('\r\n'));
                    $.triggerEvent('#input', event);
                }, event);

                expect(await page.evaluate(() =>
                    $.height('#input'))).toBe(136);
            });

            test(`contracts on ${label}`, async ({ page }) => {
                await page.evaluate((event) => {
                    $.setValue('#input', new Array(5).fill('').join('\r\n'));
                    $.triggerEvent('#input', event);
                    $.setValue('#input', '');
                    $.triggerEvent('#input', event);
                }, event);

                expect(await page.evaluate(() =>
                    $.height('#input'))).toBe(64);
            });
        }
    });
});
