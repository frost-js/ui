import { writeFileSync } from 'node:fs';
import CleanCSS from 'clean-css';

const name = process.argv[2];
const output = `${name}.min.css`;

const { errors, sourceMap, styles, warnings } = new CleanCSS({
    format: 'breakWith=lf',
    level: 1,
    rebase: true,
    rebaseTo: 'dist',
    sourceMap: true,
    sourceMapInlineSources: true,
}).minify([`dist/${name}.css`]);

for (const warning of warnings) {
    console.warn(warning);
}

if (errors.length) {
    throw new Error(errors.join('\n'));
}

writeFileSync(`dist/${output}`, `${styles}\n/*# sourceMappingURL=${output}.map */`);
writeFileSync(`dist/${output}.map`, sourceMap.toString());
