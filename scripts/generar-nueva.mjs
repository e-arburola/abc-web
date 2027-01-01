// Genera las páginas de la versión nueva en public/demo/ (ver BASE en src/nueva/paginas.js).
// Se ejecuta antes de `vite build`. Los archivos de public/demo/css y public/demo/js no se tocan.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE, generarPaginas } from '../src/nueva/paginas.js';

if (!BASE) throw new Error('Con BASE vacía hay que revisar antes cómo conviven estas páginas con las del sitio actual.');

const destino = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', BASE);
for (const carpeta of ['capsulas', 'en', 'aviso-legal']) rmSync(join(destino, carpeta), { recursive: true, force: true });

const paginas = generarPaginas();
for (const [ruta, html] of Object.entries(paginas)) {
  const carpeta = join(destino, ruta);
  mkdirSync(carpeta, { recursive: true });
  writeFileSync(join(carpeta, 'index.html'), html, 'utf8');
}
console.log(`Versión nueva: ${Object.keys(paginas).length} páginas en public${BASE}/.`);
