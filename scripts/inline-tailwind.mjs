// Compila Tailwind con las clases usadas en index.html y lo incrusta dentro
// del bloque <style id="tailwind"> para que la página no dependa de un CDN.
// Uso: npm install && npm run build:css
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const START = '/* tailwind:start */';
const END = '/* tailwind:end */';
const html = readFileSync('index.html', 'utf8');
const a = html.indexOf(START), b = html.indexOf(END);
if (a < 0 || b < a) throw new Error('No se encontraron los marcadores de Tailwind en index.html');

// Se escanea el HTML sin el CSS ya compilado, para que el resultado sea estable
const dir = mkdtempSync(join(tmpdir(), 'tw-'));
writeFileSync(join(dir, 'page.html'), html.slice(0, a) + html.slice(b));
writeFileSync(join(dir, 'input.css'), '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');

execFileSync('npx', ['tailwindcss', '-c', 'tailwind.config.js', '-i', join(dir, 'input.css'),
  '-o', join(dir, 'out.css'), '--content', join(dir, 'page.html'), '--minify'], { stdio: 'inherit' });

const css = readFileSync(join(dir, 'out.css'), 'utf8').trim();
writeFileSync('index.html', html.slice(0, a) + START + '\n' + css + '\n' + html.slice(b));
console.log(`Tailwind incrustado: ${(css.length / 1024).toFixed(1)} KB`);
