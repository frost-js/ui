import { expect, test } from '#test';

test.beforeEach(async ({ page }) => {
    await page.goto('/modules');
});

test('ESM registers components on the imported query without creating globals', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const { Alert } = await import('@fr0st/ui');
        const { default: query } = await import('@fr0st/query');
        const instance = query(document.body).alert();
        const registered = instance instanceof Alert;
        instance.dispose();
        return { registered, globals: ['$', 'fQuery', 'UI'].filter((key) => key in window) };
    });
    expect(result).toEqual({ registered: true, globals: [] });
});

test('ESM leaves existing browser globals alone', async ({ page }) => {
    const result = await page.evaluate(async () => {
        window.$ = 'dollar';
        window.fQuery = 'query';
        window.UI = 'ui';
        await import('@fr0st/ui');
        return [window.$, window.fQuery, window.UI];
    });
    expect(result).toEqual(['dollar', 'query', 'ui']);
});

test('the combined UMD bundle exposes fQuery and supports noConflict', async ({ page }) => {
    await page.evaluate(() => window.$ = 'previous');
    await page.addScriptTag({ url: '/assets/frost-ui-bundle.js' });
    const result = await page.evaluate(() => {
        const registered = window.$ === window.fQuery;
        window.fQuery.noConflict();
        const instance = window.fQuery(document.body).alert();
        const usable = instance instanceof window.UI.Alert;
        instance.dispose();
        return { registered, dollar: window.$, usable };
    });
    expect(result).toEqual({ registered: true, dollar: 'previous', usable: true });
});

test('standalone UMD uses fQuery without reclaiming the dollar alias', async ({ page }) => {
    await page.evaluate(() => window.$ = 'previous');
    await page.addScriptTag({ url: '/assets/fquery.js' });
    await page.evaluate(() => window.fQuery.noConflict());
    await page.addScriptTag({ url: '/assets/frost-ui.js' });
    const result = await page.evaluate(() => {
        const instance = window.fQuery(document.body).alert();
        const usable = instance instanceof window.UI.Alert;
        instance.dispose();
        return { dollar: window.$, usable };
    });
    expect(result).toEqual({ dollar: 'previous', usable: true });
});
