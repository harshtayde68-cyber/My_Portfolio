import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { parse } from 'node:path';
import { build, transform } from 'esbuild';

const output = new URL('./dist/', import.meta.url);
rmSync(output, { recursive: true, force: true });
mkdirSync(new URL('static/', output), { recursive: true });

// Keep the original public URLs usable for shared files and older cached pages.
cpSync('assets', new URL('assets/', output), { recursive: true, filter: (path) => !path.includes('/.') });
for (const file of ['robots.txt', 'sitemap.xml', 'style.css', 'main.js', 'projects.js', 'render.js', 'utils.js']) {
  copyFileSync(file, new URL(file, output));
}

function fingerprint(path, bytes) {
  const { name, ext } = parse(path);
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  const url = `static/${name}.${hash}${ext}`;
  writeFileSync(new URL(url, output), bytes);
  return url;
}

// Rewrite local media references, leaving absolute metadata URLs and document links stable.
const assets = new Map();
function versionAssets(text) {
  return text.replace(/<a\b[^>]*>|(?<![\w/])assets\/[\w/-]+\.(?:avif|webp|svg|woff2|png|jpg)\b/g, (path) => {
    if (path.startsWith('<a')) return path;
    if (!assets.has(path)) assets.set(path, fingerprint(path, readFileSync(path)));
    return assets.get(path);
  });
}

const bundle = await build({
  entryPoints: ['main.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  write: false,
});
const script = fingerprint('main.js', versionAssets(bundle.outputFiles[0].text));
const css = await transform(versionAssets(readFileSync('style.css', 'utf8')), {
  loader: 'css',
  minifyWhitespace: true,
});

// The complete stylesheet is small enough to inline without splitting responsive rules.
const html = readFileSync('index.html', 'utf8')
  .replace('<link rel="stylesheet" href="style.css" />', () => `<style>${css.code}</style>`)
  .replace(/ *<link rel="modulepreload" [^>]+>\n/g, '')
  .replace('src="./main.js"', `src="${script}"`);
writeFileSync(new URL('index.html', output), versionAssets(html));
console.log(`Built dist/ with ${assets.size} fingerprinted assets and ${script}`);
