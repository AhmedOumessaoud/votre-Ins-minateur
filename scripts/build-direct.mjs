// Classic browser bundle for opening the root index.html with file://.
import { build } from 'esbuild';
import { mkdir, readFile, writeFile, readdir, copyFile } from 'node:fs/promises';
await mkdir('standalone', { recursive: true });
const result = await build({
  entryPoints: ['src/main.tsx'], bundle: true, write: false, format: 'iife',
  platform: 'browser', target: ['chrome100','firefox100','safari15'], minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{ name: 'use-vite-css', setup(builder) {
    builder.onLoad({ filter: /\.css$/ }, () => ({ contents: '', loader: 'js' }));
  } }],
});
await writeFile('standalone/app.js', result.outputFiles[0].text.replaceAll('/assets/', './public/assets/'));
const builtHtml = await readFile('dist/index.html', 'utf8');
const cssPath = builtHtml.match(/href="([^" ]+\.css)"/)[1];
await copyFile('dist/' + cssPath.replace(/^\//, ''), 'standalone/app.css');
const html = await readFile('index.html', 'utf8');
if (!html.includes('direct-file-loader')) throw new Error('Missing direct file loader in index.html');
console.log('Direct-open version ready: index.html + standalone/ + public/assets/');
