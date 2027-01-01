// Plantillas de la página nueva. No lee ni escribe archivos: devuelve { ruta: html }.
// La usa scripts/generar-nueva.mjs.
import { TEXTOS, SERVICIOS } from './textos.js';
import { BLOG_POSTS } from '../capsulas.js';
import { REDES } from '../redes.js';

// Para publicarla como portada de abc.cr: BASE = '' e INDEXAR = true.
export const BASE = '/demo';
export const INDEXAR = false;
// Muestra el selector verde/azul para elegir la propuesta. Al decidir: false y COLOR con la elegida.
export const COMPARAR = true;
export const COLOR = 'verde';

const SITIO = 'https://abc.cr';
const NOMBRE = 'Accounting Bytes & Consulting';
// Claves públicas de Web3Forms, las mismas del sitio actual: contacto y boletín (tributario@abc.cr).
const CLAVE_CONTACTO = '3da531ae-766d-451e-be30-8b39a322fe1f';
const CLAVE_BOLETIN = '006a52e9-e9e5-44a3-b8a7-bbe573ef0967';
const ENVIO = 'https://api.web3forms.com/submit';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON dentro de <script>: "<" escapado para que nada cierre la etiqueta.
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
// "Formulario D-270" no se parte en dos renglones.
const junto = (s) => esc(s).replace(/D-270/g, '<span class="junto">D-270</span>');

const otro = (t) => (t.idioma === 'es' ? TEXTOS.en : TEXTOS.es);
const raizDe = (t) => (t.idioma === 'en' ? '/en/' : '/');
const rutas = {
  inicio: (t) => raizDe(t),
  capsulas: (t) => `${raizDe(t)}capsulas/`,
  capsula: (id) => (t) => `${raizDe(t)}capsulas/${id}/`,
  legal: (t) => (t.idioma === 'en' ? '/en/legal/' : '/aviso-legal/'),
};
const whatsapp = (t) => `https://wa.me/50684141438?text=${encodeURIComponent(t.mensajeWhatsApp)}`;

// "181126-..." -> "2026-11-18" (DDMMAA)
const fechaISO = (id) => `20${id.slice(4, 6)}-${id.slice(2, 4)}-${id.slice(0, 2)}`;
const MESES = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};
const fechaCorta = (id, t) => {
  const [a, m, d] = fechaISO(id).split('-').map(Number);
  const mes = MESES[t.idioma][m - 1];
  return t.idioma === 'es' ? `${d} ${mes} ${a}` : `${mes} ${d}, ${a}`;
};

/* ---------- Piezas comunes ---------- */

function cabeza(t, { titulo, descripcion, ruta, tipo = 'website', datos, extra = '' }) {
  const url = SITIO + ruta(t);
  const buscadores = INDEXAR
    ? `<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es-CR" href="${SITIO}${ruta(TEXTOS.es)}">
<link rel="alternate" hreflang="en" href="${SITIO}${ruta(TEXTOS.en)}">
<link rel="alternate" hreflang="x-default" href="${SITIO}${ruta(TEXTOS.es)}">`
    : '<meta name="robots" content="noindex, nofollow">';
  const letra = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&amp;display=swap';
  return `<!DOCTYPE html>
<html lang="${t.html}" data-color="${COLOR}">
<head>
<meta charset="utf-8">
${COMPARAR ? `<script src="${BASE}/js/comparar.js"></script>\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
${buscadores}
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="${esc(NOMBRE)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.og}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0d2a21">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${letra}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="${letra}"></noscript>
<link rel="stylesheet" href="${BASE}/css/estilos.css">
${datos ? `<script type="application/ld+json">${json(datos)}</script>\n` : ''}${extra}<script defer src="${BASE}/js/menu.js"></script>
<script defer src="${BASE}/js/sorpresas.js"></script>
</head>
`;
}

function cabecera(t, ruta, enInicio) {
  const inicio = enInicio ? '' : BASE + rutas.inicio(t);
  const enlaces = ['servicios', 'orientador', 'perfil', 'capsulas', 'formulario']
    .map((id) => `<a href="${inicio}#${id}">${t.nav[id === 'formulario' ? 'contacto' : id]}</a>`)
    .join('\n      ');
  const o = otro(t);
  const idioma = `<a class="idioma" href="${BASE}${ruta(o)}" hreflang="${o.html}" lang="${o.html}" aria-label="${t.otroIdioma}">${t.otroCorto}</a>`;
  return `<a class="saltar" href="#contenido">${t.saltar}</a>
<header class="cabecera">
  <div class="cabecera-fila marco">
    <a class="logo" href="${enInicio ? '#inicio' : inicio}"><img src="/logo.svg" width="1740" height="620" alt="${esc(NOMBRE)}, ${t.nav.inicio}"></a>
    <nav class="nav-ancha" aria-label="${t.nav.principal}">
      ${enlaces}
    </nav>
    ${idioma}
    <a class="boton boton-cabecera" href="${whatsapp(t)}">${t.nav.whatsapp}</a>
    <details class="menu">
      <summary>${t.nav.menu}</summary>
      <nav aria-label="${t.nav.menu}">
      ${enlaces}
        <a class="boton" href="${whatsapp(t)}">${t.nav.whatsapp}</a>
      </nav>
    </details>
  </div>
</header>
`;
}

function pie(t) {
  return `<footer class="pie">
  <div class="marco">
    <div class="pie-alto">
      <p class="pie-nombre">Accounting <button class="bytes" type="button">Bytes</button> <br>&amp; Consulting</p>
      <div class="pasarela" aria-hidden="true"></div>
    </div>
    <div class="pie-fila">
      <p>${t.pie.texto}</p>
      <nav aria-label="${t.pie.redes}">
        ${REDES.map((r) => `<a href="${esc(r.url)}">${r.nombre}</a>`).join('\n        ')}
      </nav>
      <p><a class="enlace" href="${BASE}${rutas.legal(t)}">${t.pie.legal}</a></p>
    </div>
  </div>
</footer>
${COMPARAR ? `<div class="comparar" role="group" aria-label="${t.comparar.titulo}">
  <button type="button" data-elige="verde" style="--muestra:#0d2a21">${t.comparar.verde}</button>
  <button type="button" data-elige="azul" style="--muestra:#1a5f9e">${t.comparar.azul}</button>
</div>
` : ''}`;
}

/* ---------- Secciones de la portada ---------- */

const secServicios = (t) => `
  <section id="servicios" class="papel" aria-labelledby="t-servicios">
    <div class="marco">
      <h2 id="t-servicios" data-entra>${t.servicios.linea1} <br>${t.servicios.linea2}</h2>
${t.servicios.grupos
  .map(
    (g) => `      <div class="grupo rejilla">
        <h3 data-entra>${g.titulo}</h3>
        <ul class="lista-servicios">
${g.lista
  .map(([, nombre, texto, formularios]) => `          <li data-entra><h4>${junto(nombre)}</h4><p>${texto}${formularios ? ` <span>${formularios}</span>` : ''}</p></li>`)
  .join('\n')}
        </ul>
      </div>`,
  )
  .join('\n')}
    </div>
  </section>
`;

function secOrientador(t) {
  const o = t.orientador;
  const nombres = Object.fromEntries(t.servicios.grupos.flatMap((g) => g.lista.map(([clave, nombre]) => [clave, nombre])));
  const datos = {
    nota: o.nota, whatsapp: o.whatsapp, formulario: o.formulario, mensaje: o.mensaje,
    casos: Object.fromEntries(
      Object.entries(o.casos).map(([clave, c]) => [
        clave,
        { caso: c.caso, titulo: c.titulo, servicios: c.servicios.map(([s, motivo]) => ({ nombre: nombres[s], valor: SERVICIOS[s], motivo })) },
      ]),
    ),
  };
  return `
  <!-- Espacio abierto: aquí el libro se reparte en las nueve pilas, a la vista -->
  <div class="paso" data-etapa="2" aria-hidden="true"><div class="fijo"></div></div>

  <section id="orientador" aria-labelledby="t-orientador">
    <div class="marco">
      <div class="rejilla cabeza-orientador">
        <h2 id="t-orientador" data-entra>${o.titulo}</h2>
        <p data-entra>${o.texto}</p>
      </div>
      <div class="rejilla cuerpo-orientador">
        <form id="form-orientador" data-entra>
          <fieldset>
            <legend class="solo-lector">${o.leyenda}</legend>
${Object.entries(o.casos).map(([v, c]) => `            <label><input type="radio" name="caso" value="${v}"><span>${c.opcion}</span></label>`).join('\n')}
          </fieldset>
        </form>
        <div id="resultado" aria-live="polite" data-entra>
          <p>${o.espera}</p>
          <p><a class="enlace" href="#servicios">${o.todos}</a></p>
        </div>
      </div>
    </div>
    <script type="application/json" id="datos-orientador">${json(datos)}</script>
  </section>
`;
}

// "Buzón hacendario: el medio de..." se reparte en título grande y complemento.
function partirTitulo(post, t) {
  const titulo = post.title[t.idioma];
  const i = titulo.indexOf(': ');
  if (i < 0) return [titulo, post.summary[t.idioma]];
  const resto = titulo.slice(i + 2);
  return [titulo.slice(0, i), resto[0].toUpperCase() + resto.slice(1)];
}

const filaCapsula = (p, t, extra = '') =>
  `<li${extra}><a href="${BASE}${rutas.capsula(p.id)(t)}"><time datetime="${fechaISO(p.id)}">${fechaCorta(p.id, t)}</time><span>${junto(p.title[t.idioma])}</span></a></li>`;

function secCapsulas(t) {
  const [primera, ...resto] = BLOG_POSTS;
  const [grande, complemento] = partirTitulo(primera, t);
  return `
  <section id="capsulas" aria-labelledby="t-capsulas">
    <div class="marco">
      <h2 id="t-capsulas" data-entra>${t.capsulas.titulo}</h2>
      <a class="principal rejilla" href="${BASE}${rutas.capsula(primera.id)(t)}" data-entra>
        <h3>${junto(grande)}</h3>
        <div>
          <p>${junto(complemento)}</p>
          <time datetime="${fechaISO(primera.id)}">${primera.date[t.idioma]}</time>
        </div>
      </a>
      <div class="rejilla resto">
        <p data-entra><a class="enlace" href="${BASE}${rutas.capsulas(t)}">${t.capsulas.todas}</a></p>
        <ul>
          ${resto.slice(0, 5).map((p) => filaCapsula(p, t, ' data-entra')).join('\n          ')}
        </ul>
      </div>
    </div>
  </section>
`;
}

function secFormulario(t) {
  const f = t.formulario;
  const b = t.boletin;
  const legal = `<a href="${BASE}${rutas.legal(t)}" target="_blank" rel="noopener">${f.legal}</a>.`;
  const op = `<small>${f.opcional}</small>`;
  const nombres = t.servicios.grupos.flatMap((g) => g.lista);
  const trampa = `<label class="trampa" aria-hidden="true">${f.noMarcar} <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label>`;
  return `
  <section id="formulario" class="papel" aria-labelledby="t-formulario">
    <div class="marco rejilla">
      <div class="columna-envio">
        <h2 id="t-formulario" data-entra>${f.titulo}</h2>
        <p class="entrada" data-entra>${f.texto}</p>
        <form class="envio" id="form-contacto" action="${ENVIO}" method="POST" data-envio="contacto" data-ok="${esc(f.ok)}" data-error="${esc(f.error)}" data-enviando="${esc(f.enviando)}">
          <input type="hidden" name="access_key" value="${CLAVE_CONTACTO}">
          <input type="hidden" name="subject" value="Consulta desde abc.cr">
          <input type="hidden" name="idioma" value="${t.idioma}">
          <p><label for="c-nombre">${f.nombre}</label><input id="c-nombre" name="name" type="text" required autocomplete="name"></p>
          <p><label for="c-telefono">${f.telefono}</label><input id="c-telefono" name="phone" type="tel" required autocomplete="tel"></p>
          <p><label for="c-correo">${f.correo} ${op}</label><input id="c-correo" name="email" type="email" autocomplete="email"></p>
          <p><label for="c-servicio">${f.servicio} ${op}</label><select id="c-servicio" name="service">
            <option value="">${f.elija}</option>
            ${nombres.map(([clave, nombre]) => `<option value="${esc(SERVICIOS[clave])}">${nombre}</option>`).join('\n            ')}
            <option value="Otro tema">${f.otro}</option>
          </select></p>
          <p class="ancho"><label for="c-mensaje">${f.mensaje} ${op}</label><textarea id="c-mensaje" name="message" rows="5"></textarea></p>
          ${trampa}
          <label class="acepto ancho"><input type="checkbox" name="consent" value="Sí" required><span>${f.acepto} ${legal}</span></label>
          <p class="ancho"><button class="boton" type="submit">${f.enviar}</button></p>
          <p class="aviso-envio ancho" role="status"></p>
        </form>
      </div>
      <div class="escritorio" aria-hidden="true"><div></div></div>
      <div class="columna-boletin">
        <h3>${b.titulo}</h3>
        <p>${b.texto}</p>
        <form class="envio" id="form-boletin" action="${ENVIO}" method="POST" data-envio="boletin" data-ok="${esc(b.ok)}" data-error="${esc(b.error)}" data-enviando="${esc(b.enviando)}">
          <input type="hidden" name="access_key" value="${CLAVE_BOLETIN}">
          <input type="hidden" name="subject" value="Inclusión en lista de distribución (tributario@abc.cr) — abc.cr">
          <input type="hidden" name="from_name" value="Suscriptor Newsletter abc.cr">
          <input type="hidden" name="distribution_list" value="tributario@abc.cr">
          <input type="hidden" name="idioma" value="${t.idioma}">
          <p class="ancho"><label for="b-correo">${f.correo}</label><input id="b-correo" name="email" type="email" required autocomplete="email"></p>
          ${trampa}
          <label class="acepto ancho"><input type="checkbox" name="consent" value="Sí" required><span>${b.acepto} ${legal}</span></label>
          <p class="ancho"><button class="boton" type="submit">${b.enviar}</button></p>
          <p class="aviso-envio ancho" role="status"></p>
        </form>
      </div>
    </div>
  </section>
`;
}

/* ---------- Páginas ---------- */

function paginaInicio(t) {
  const negocio = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: NOMBRE,
    alternateName: 'ABC',
    url: `${SITIO}/`,
    email: 'contacto@abc.cr',
    telephone: '+506-8414-1438',
    description: 'Servicios de contabilidad, asesoría fiscal y cumplimiento tributario para pymes y personas en Costa Rica.',
    openingHours: ['Mo-Fr 09:00-16:30'],
    sameAs: REDES.map((r) => r.url),
    areaServed: [{ '@type': 'City', name: 'San José' }, { '@type': 'Country', name: 'Costa Rica' }],
    founder: { '@type': 'Person', name: 'Eduardo Bermúdez Arburola', jobTitle: 'Contador Privado Incorporado' },
  };
  const tres = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
  const extra = `<script type="importmap">{ "imports": { "three": "${tres}" } }</script>
<link rel="modulepreload" href="${BASE}/js/escena.js">
<link rel="modulepreload" href="${tres}">
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
<script type="module" src="${BASE}/js/movimiento.js"></script>
`;
  return `${cabeza(t, { ...t.meta, ruta: rutas.inicio, datos: negocio, extra })}<body>
<canvas id="escena" aria-hidden="true"></canvas>
${cabecera(t, rutas.inicio, true)}
<main id="contenido">

  <section id="inicio" class="escena-abierta" data-etapa="0" aria-labelledby="t-inicio">
    <div class="marco"><div class="bloque">
      <h1 id="t-inicio" data-entra>${t.inicio.linea1} <br>${t.inicio.linea2}</h1>
      <div class="inicio-texto" data-entra>
        <p>${esc(t.inicio.texto)}</p>
        <p class="acciones">
          <a class="boton" href="${whatsapp(t)}">${t.nav.whatsapp}</a>
          <a class="enlace" href="#servicios">${t.inicio.servicios}</a>
        </p>
      </div>
    </div></div>
  </section>

  <section id="orden" class="escena-abierta" data-etapa="1" aria-labelledby="t-orden">
    <div class="fijo">
      <div class="franja">
        <div class="marco rejilla">
          <h2 id="t-orden" data-entra>${t.orden.titulo}</h2>
          <p data-entra>${t.orden.texto}</p>
        </div>
      </div>
    </div>
  </section>
${secServicios(t)}${secOrientador(t)}
  <section id="compromiso" class="escena-abierta" data-etapa="2" aria-labelledby="t-compromiso">
    <div class="marco">
      <div class="mitad">
        <h2 id="t-compromiso" data-entra>${t.compromiso.titulo}</h2>
        <p class="entrada" data-entra>${t.compromiso.texto}</p>
        <dl data-entra>
${t.compromiso.valores.map(([v, d]) => `          <div><dt>${v}</dt><dd>${d}</dd></div>`).join('\n')}
        </dl>
      </div>
    </div>
  </section>

  <section id="perfil" class="papel" aria-labelledby="t-perfil">
    <div class="marco rejilla">
      <figure data-entra><img src="/perfil.jpg" width="512" height="512" loading="lazy" alt="${esc(t.perfil.alt)}"><button class="saludo" type="button" aria-label="${t.perfil.saludo}"></button></figure>
      <div class="perfil-texto">
        <h2 id="t-perfil" data-entra>Eduardo Bermúdez Arburola</h2>
        <p class="entrada" data-entra>${t.perfil.texto}</p>
        <h3 data-entra>${t.perfil.formacion}</h3>
        <ul class="formacion" data-entra>
${t.perfil.estudios.map(([e, u]) => `          <li><strong>${e}</strong> ${u}</li>`).join('\n')}
        </ul>
      </div>
    </div>
  </section>
${secCapsulas(t)}${secFormulario(t)}
  <section id="contacto" class="escena-abierta" data-etapa="3" aria-labelledby="t-contacto">
    <div class="franja">
      <div class="marco">
        <h2 id="t-contacto" data-entra>${t.contacto.titulo}</h2>
        <div class="vias" data-entra>
          <p><span>WhatsApp</span><a href="${whatsapp(t)}">+506 8414-1438</a></p>
          <p><span>${t.contacto.correo}</span><a href="mailto:contacto@abc.cr">contacto@abc.cr</a></p>
          <p class="horario"><span>${t.contacto.dias}</span>${t.contacto.horas}</p>
        </div>
      </div>
    </div>
  </section>

</main>

${pie(t)}
<script type="module" async src="${BASE}/js/orientador.js"></script>
<script type="module" async src="${BASE}/js/formulario.js"></script>
</body>
</html>
`;
}

const paginaInterior = (t, meta, contenido) =>
  `${cabeza(t, meta)}<body class="interior">
${cabecera(t, meta.ruta, false)}
<main id="contenido" class="papel">
  <div class="marco rejilla">
${contenido}
  </div>
</main>

${pie(t)}</body>
</html>
`;

function paginaLista(t) {
  const c = t.capsulas;
  return paginaInterior(
    t,
    { titulo: c.metaTitulo, descripcion: c.metaDescripcion, ruta: rutas.capsulas },
    `    <div class="interior-cabeza"><h1>${c.titulo}</h1><p class="entrada">${c.subtitulo}</p></div>
    <ul class="lista-capsulas">
${BLOG_POSTS.map(
  (p) => `      <li><a href="${BASE}${rutas.capsula(p.id)(t)}"><h2>${junto(p.title[t.idioma])}</h2></a><p>${junto(p.summary[t.idioma])}</p><p class="datos"><time datetime="${fechaISO(p.id)}">${p.date[t.idioma]}</time> · ${p.readTime[t.idioma]}</p></li>`,
).join('\n')}
    </ul>`,
  );
}

function paginaCapsula(p, t) {
  const c = t.capsulas;
  const titulo = p.title[t.idioma];
  const ruta = rutas.capsula(p.id);
  const conEnlaces = (texto) =>
    esc(texto).replace(/https?:\/\/[^\s|]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  const articulo = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: titulo,
    description: p.summary[t.idioma],
    datePublished: fechaISO(p.id),
    dateModified: fechaISO(p.id),
    inLanguage: t.html,
    url: SITIO + ruta(t),
    mainEntityOfPage: SITIO + ruta(t),
    author: { '@type': 'Person', name: 'Eduardo Bermúdez Arburola', jobTitle: 'Contador Privado Incorporado' },
    publisher: { '@type': 'Organization', name: NOMBRE, url: `${SITIO}/` },
  };
  return paginaInterior(
    t,
    { titulo: titulo.length + 6 <= 60 ? `${titulo} | ABC` : titulo, descripcion: p.summary[t.idioma], ruta, tipo: 'article', datos: articulo },
    `    <article class="lectura">
      <h1>${junto(titulo)}</h1>
      <p class="datos"><time datetime="${fechaISO(p.id)}">${p.date[t.idioma]}</time> · ${p.readTime[t.idioma]}</p>
${p.content[t.idioma].map((x) => `      <p>${conEnlaces(x)}</p>`).join('\n')}
      <p class="nota">${c.aviso}</p>
      <p class="acciones"><a class="boton" href="${BASE}${rutas.inicio(t)}#formulario">${c.consultar}</a><a class="enlace" href="${BASE}${rutas.capsulas(t)}">${c.volver}</a></p>
    </article>`,
  );
}

const paginaLegal = (t) =>
  paginaInterior(
    t,
    { titulo: `${t.legal.titulo} | ABC`, descripcion: t.legal.metaDescripcion, ruta: rutas.legal },
    `    <article class="lectura legal">
      <h1>${t.legal.titulo}</h1>
${t.legal.secciones.map((s) => `      <h2>${esc(s.heading)}</h2>\n      <p>${esc(s.text)}</p>`).join('\n')}
    </article>`,
  );

export function generarPaginas() {
  const salida = {};
  for (const t of [TEXTOS.es, TEXTOS.en]) {
    salida[rutas.inicio(t)] = paginaInicio(t);
    salida[rutas.capsulas(t)] = paginaLista(t);
    salida[rutas.legal(t)] = paginaLegal(t);
    for (const p of BLOG_POSTS) salida[rutas.capsula(p.id)(t)] = paginaCapsula(p, t);
  }
  return salida;
}
