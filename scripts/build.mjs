import { build } from 'esbuild';

// Satu build per bahasa. Isi halaman diambil dari src/content/<lang>.js melalui alias @content.
const targets = [
  { lang: 'en', outfile: 'Asset/dist/app.js' },
  { lang: 'ko', outfile: 'Asset/dist/app-ko.js' }
];

for (const { lang, outfile } of targets) {
  await build({
    entryPoints: ['src/app.jsx'], bundle: true, minify: true, sourcemap: true, outfile,
    alias: { '@content': `./src/content/${lang}.js` },
    loader: { '.jsx': 'jsx' }, jsx: 'automatic', target: ['es2020'],
    define: { 'process.env.NODE_ENV': '"production"' }
  });
}
console.log('Built: Asset/dist/app.js + app.css (EN), Asset/dist/app-ko.js + app-ko.css (KO)');
