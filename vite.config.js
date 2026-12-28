import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
    const bundle = mode === 'bundle';
    const isUmd = bundle || mode === 'umd';
    const prefix = bundle ? 'frost-ui-bundle' : 'frost-ui';
    const filename = isUmd ? prefix : 'frost-ui.esm';

    return {
        build: {
            emptyOutDir: false,
            lib: {
                entry: bundle ? 'src/js/bundle.js' : 'src/js/index.js',
                name: 'UI',
            },
            minify: false,
            rolldownOptions: {
                external: bundle ? [] : ['@fr0st/query'],
                output: [false, true].map((minify) => ({
                    entryFileNames: `${filename}${minify ? '.min' : ''}.js`,
                    format: isUmd ? 'umd' : 'es',
                    minify,
                    ...(isUmd && { name: 'UI' }),
                    ...(mode === 'umd' && { globals: { '@fr0st/query': 'fQuery' } }),
                })),
            },
            sourcemap: true,
            target: 'baseline-widely-available',
        },
    };
});
