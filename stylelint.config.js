import frostConfig from '@fr0st/stylelint-config';

// Map the v4 preset to Stylelint 18's SCSS namespace until the new preset is published.
const rules = Object.fromEntries(
    Object.entries(frostConfig.rules)
        .filter(([name]) => name.startsWith('@stylistic/'))
        .map(([name, value]) => [name.replace('@stylistic/', '@stylistic/scss/'), value]),
);

export default {
    extends: [
        '@fr0st/stylelint-config',
    ],
    overrides: [
        {
            files: '**/*.scss',
            rules: {
                ...rules,
                '@stylistic/scss/value-list-comma-space-after': 'always-single-line',
            },
        },
    ],
};
