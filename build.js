// Menyalin src/index.html ke www/ dengan Tailwind dan font lokal (tanpa CDN).
const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

const source = ['src/index.html', 'index.html'].find((f) => fs.existsSync(f));
if (!source) throw new Error('index.html tidak ditemukan di repo');
let html = fs.readFileSync(source, 'utf8');

// Ambil konfigurasi Tailwind dari dalam HTML
const configRe = /<script>\s*tailwind\.config\s*=[\s\S]*?<\/script>/;
const match = html.match(configRe);
if (!match) throw new Error('tailwind.config tidak ditemukan di index.html');
const sandbox = { tailwind: {} };
vm.runInNewContext(match[0].replace(/<\/?script>/g, ''), sandbox);
const config = { ...sandbox.tailwind.config, content: ['./' + source] };

fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www/fonts', { recursive: true });
fs.writeFileSync('www/tw.config.js', 'module.exports = ' + JSON.stringify(config));
fs.writeFileSync('www/tw.input.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execSync('npx tailwindcss -c www/tw.config.js -i www/tw.input.css -o www/tailwind.css --minify', { stdio: 'inherit' });
fs.rmSync('www/tw.config.js');
fs.rmSync('www/tw.input.css');

let fontCss = '';
for (const w of [400, 500, 600, 700]) {
  const file = `inter-latin-${w}-normal.woff2`;
  fs.copyFileSync(`node_modules/@fontsource/inter/files/${file}`, `www/fonts/${file}`);
  fontCss += `@font-face{font-family:'Inter';font-weight:${w};font-display:swap;src:url(fonts/${file}) format('woff2')}\n`;
}
fs.writeFileSync('www/fonts.css', fontCss);

html = html
  .replace(configRe, '')
  .replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, '')
  .replace(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>/g, '')
  .replace('</head>', '<link rel="stylesheet" href="fonts.css">\n<link rel="stylesheet" href="tailwind.css">\n</head>');
fs.writeFileSync('www/index.html', html);
console.log('Selesai: www/');
