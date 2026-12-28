import { globSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const css = 'text/css; charset=utf-8';
const html = 'text/html; charset=utf-8';
const javaScript = 'text/javascript; charset=utf-8';

const routes = new Map([
    ['/', { contentType: html, file: new URL('../app/index.html', import.meta.url) }],
    ['/modules', { contentType: html, file: new URL('../app/modules.html', import.meta.url) }],
    ['/assets/core.esm.js', { contentType: javaScript, file: new URL(import.meta.resolve('@fr0st/core')) }],
    ['/assets/fquery.esm.js', { contentType: javaScript, file: new URL(import.meta.resolve('@fr0st/query')) }],
    ['/assets/fquery.js', { contentType: javaScript, file: new URL(import.meta.resolve('@fr0st/query/dist/fquery.js')) }],
    ['/assets/frost-ui.esm.js', { contentType: javaScript, file: new URL('../../../dist/frost-ui.esm.js', import.meta.url) }],
    ['/assets/frost-ui.js', { contentType: javaScript, file: new URL('../../../dist/frost-ui.js', import.meta.url) }],
    ['/assets/frost-ui-bundle.js', { contentType: javaScript, file: new URL('../../../dist/frost-ui-bundle.js', import.meta.url) }],
    ['/assets/frost-ui.css', { contentType: css, file: new URL('../../../dist/frost-ui.css', import.meta.url) }],
]);

routes.set('/__ready/ui', routes.get('/'));

const root = new URL('../../../', import.meta.url);
for (const path of globSync('src/js/**/*.js', { cwd: root })) {
    const file = new URL(path, root);
    routes.set(file.href.replace(root.href, '/'), { contentType: javaScript, file });
}

const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const route = routes.get(url.pathname);

    if (!route) {
        response.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8',
        });
        response.end('Not found');
        return;
    }

    try {
        const data = await readFile(route.file);

        response.writeHead(200, {
            'Content-Type': route.contentType,
        });
        response.end(data);
    } catch {
        response.writeHead(500, {
            'Content-Type': 'text/plain; charset=utf-8',
        });
        response.end('Internal server error');
    }
});

server.listen(Number(process.env.PORT ?? 3001));
