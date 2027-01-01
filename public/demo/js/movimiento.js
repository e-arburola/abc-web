// Movimiento de la página: scroll, escena 3D, entradas de texto y enlaces internos.
// Cada parte es independiente: si falta una librería o WebGL, el resto sigue funcionando.

const raiz = document.documentElement;
const mqReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
const mqPunteroFino = window.matchMedia('(hover: hover) and (pointer: fine)');
const mqMovil = window.matchMedia('(max-width: 767px), (pointer: coarse) and (max-width: 1024px)');

const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

let reducido = mqReducido.matches;

/* ---------- Mapa de scroll a etapa ---------- */

// Parte del cambio que ocurre tapada; el resto se ve mientras entra la sección.
const AVANCE_TAPADO = 0.65;
// La etapa se completa cuando la sección está a esta fracción de pantalla del borde superior.
const CIERRE = 0.25;

let tramos = []; // { top, bottom, etapa } de cada sección transparente
let claves = []; // [scroll, etapa] en orden ascendente

function medir() {
  const alto = window.innerHeight;
  const maximo = Math.max(0, raiz.scrollHeight - alto);

  tramos = [...document.querySelectorAll('[data-etapa]')].map((seccion) => {
    const caja = seccion.getBoundingClientRect();
    return {
      top: caja.top + window.scrollY,
      bottom: caja.bottom + window.scrollY,
      etapa: Number(seccion.dataset.etapa),
      fijo: seccion.querySelector('.fijo'),
      vacio: seccion.classList.contains('paso'),
    };
  });

  claves = [];
  const agregar = (y, etapa) => {
    const previa = claves.length ? claves[claves.length - 1][0] : 0;
    claves.push([Math.max(previa, limitar(y, 0, maximo)), etapa]);
  };

  tramos.forEach((tramo, i) => {
    if (i === 0) {
      agregar(0, tramo.etapa);
      return;
    }
    const anterior = tramos[i - 1];
    if (tramo.fijo) {
      // Un respiro al llegar y otro al final, para ver completas las dos figuras.
      const recorrido = tramo.bottom - tramo.fijo.offsetHeight - tramo.top;
      // El espacio sin texto no espera: el libro empieza a soltarse justo antes de llenar la pantalla.
      agregar(tramo.top + (tramo.vacio ? -alto * 0.1 : recorrido * 0.06), anterior.etapa);
      agregar(tramo.top + recorrido * 0.86, tramo.etapa);
    } else {
      const salto = tramo.etapa - anterior.etapa;
      agregar(anterior.bottom, anterior.etapa);
      agregar(tramo.top - alto, anterior.etapa + salto * AVANCE_TAPADO);
      agregar(tramo.top - alto * CIERRE, tramo.etapa);
    }
  });
}

function etapaContinua(y) {
  if (!claves.length) return 0;
  for (let i = claves.length - 1; i >= 0; i--) {
    const [y0, e0] = claves[i];
    if (y < y0) continue;
    const siguiente = claves[i + 1];
    if (!siguiente) return e0;
    const [y1, e1] = siguiente;
    return y1 > y0 ? e0 + ((e1 - e0) * (y - y0)) / (y1 - y0) : e1;
  }
  return claves[0][1];
}

// Con movimiento reducido: la etapa entera de la sección transparente que más se ve,
// o la de la última que quedó atrás si no se ve ninguna.
function etapaFija(y) {
  const fin = y + window.innerHeight;
  let mejor = (tramos.findLast((t) => t.top <= y) ?? tramos[0])?.etapa ?? 0;
  let mayor = 0;
  for (const t of tramos) {
    const visible = Math.min(fin, t.bottom) - Math.max(y, t.top);
    if (visible > mayor) {
      mayor = visible;
      mejor = t.etapa;
    }
  }
  return mejor;
}

/* ---------- Escena ---------- */

let escena = null;
let corriendo = true;
let ultimaEtapa = null;
let turno = 0;

function hayWebGL2() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

async function iniciarEscena() {
  const miTurno = ++turno;
  try {
    const canvas = document.getElementById('escena');
    if (!canvas) throw new Error('No existe el canvas #escena');
    if (!hayWebGL2()) throw new Error('WebGL2 no disponible');
    // Si el CDN no contesta, la página no se queda guardando espacio para una escena que no llega.
    const { crearEscena } = await Promise.race([
      import('./escena.js'),
      new Promise((_, rechazar) => setTimeout(() => rechazar(new Error('La escena tardó demasiado')), 10000)),
    ]);
    if (miTurno !== turno) return;
    const nueva = await crearEscena(canvas, {
      reducido, movil: mqMovil.matches, color: raiz.dataset.color,
    });
    if (miTurno !== turno) {
      nueva.destruir();
      return;
    }
    canvas.addEventListener('webglcontextlost', () => {
      if (canvas.isConnected) raiz.classList.add('sin-3d');
    });
    canvas.addEventListener('webglcontextrestored', () => raiz.classList.remove('sin-3d'));
    escena = nueva;
    corriendo = true;
    ultimaEtapa = null;
    raiz.classList.remove('sin-3d');
    actualizar();
  } catch (error) {
    if (miTurno !== turno) return;
    escena = null;
    raiz.classList.add('sin-3d');
    console.warn('La página sigue sin escena 3D:', error);
  }
}

function reiniciarEscena() {
  turno++;
  const canvas = document.getElementById('escena');
  if (escena) {
    const vieja = escena;
    escena = null;
    // Un canvas cuyo contexto se liberó no se puede reutilizar: se cambia por una copia.
    canvas.replaceWith(canvas.cloneNode(false));
    try {
      vieja.destruir();
    } catch (error) {
      console.warn(error);
    }
  }
  iniciarEscena();
}

function escenaALaVista(y) {
  if (document.hidden) return false;
  // Un pequeño margen la reanuda justo antes de que se destape.
  const margen = window.innerHeight * 0.1;
  return tramos.some((t) => t.bottom > y - margen && t.top < y + window.innerHeight + margen);
}

function actualizar() {
  if (!escena) return;
  const y = window.scrollY;
  const visible = escenaALaVista(y);
  const etapa = reducido ? etapaFija(y) : etapaContinua(y);
  const reanuda = visible && !corriendo;

  if (reanuda) escena.seguir();
  if (reanuda || etapa !== ultimaEtapa) {
    ultimaEtapa = etapa;
    escena.irA(etapa);
  }
  if (!visible && corriendo) escena.pausar();
  corriendo = visible;
}

let pendiente = 0;
function pedirActualizacion() {
  if (pendiente) return;
  pendiente = requestAnimationFrame(() => {
    pendiente = 0;
    actualizar();
  });
}

function recalcular() {
  medir();
  actualizar();
  window.ScrollTrigger?.refresh();
}

let espera = 0;
function pedirRecalculo() {
  clearTimeout(espera);
  espera = setTimeout(recalcular, 120);
}

/* ---------- Scroll suave ---------- */

let lenis = null;
let latido = null;

function iniciarLenis() {
  const { gsap, ScrollTrigger, Lenis } = window;
  if (lenis || reducido || !gsap || !ScrollTrigger || !Lenis) return;
  try {
    lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    latido = (segundos) => lenis?.raf(segundos * 1000);
    gsap.ticker.add(latido);
    gsap.ticker.lagSmoothing(0);
    // scroll-behavior: smooth en el CSS pelearía con Lenis.
    raiz.style.scrollBehavior = 'auto';
  } catch (error) {
    console.warn('Se usa el scroll normal:', error);
    detenerLenis();
  }
}

function detenerLenis() {
  if (latido) window.gsap?.ticker.remove(latido);
  lenis?.destroy();
  lenis = null;
  latido = null;
  raiz.style.scrollBehavior = '';
}

/* ---------- Enlaces internos ---------- */

function margenSuperior(destino) {
  const propio = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
  const general = parseFloat(getComputedStyle(raiz).scrollPaddingTop) || 0;
  if (propio + general > 0) return propio + general;
  const cabecera = document.querySelector('header');
  if (!cabecera) return 0;
  const fija = ['fixed', 'sticky'].includes(getComputedStyle(cabecera).position);
  return fija ? cabecera.offsetHeight : 0;
}

function enfocar(destino) {
  destino.focus({ preventScroll: true });
  if (document.activeElement === destino) return;
  destino.setAttribute('tabindex', '-1');
  destino.style.outline = 'none';
  destino.addEventListener(
    'blur',
    () => {
      destino.removeAttribute('tabindex');
      destino.style.outline = '';
    },
    { once: true },
  );
  destino.focus({ preventScroll: true });
}

function alHacerClic(evento) {
  if (evento.defaultPrevented || evento.button !== 0) return;
  if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
  const enlace = evento.target.closest?.('a[href]');
  if (!enlace || enlace.target === '_blank' || !enlace.hash) return;
  if (enlace.origin !== location.origin || enlace.pathname !== location.pathname) return;
  const destino = document.getElementById(decodeURIComponent(enlace.hash.slice(1)));
  if (!destino) return;

  evento.preventDefault();
  // Se cierra antes de medir: el menú abierto puede cambiar el alto de la cabecera.
  document.querySelectorAll('header details[open]').forEach((menu) => menu.removeAttribute('open'));

  const y = Math.max(
    0,
    destino.getBoundingClientRect().top + window.scrollY - margenSuperior(destino),
  );
  if (location.hash !== enlace.hash) history.pushState(null, '', enlace.hash);
  enfocar(destino);
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: reducido ? 'instant' : 'smooth' });
}

/* ---------- Entradas de texto ---------- */

let entradas = null; // IntersectionObserver mientras las entradas están activas

function iniciarEntradas() {
  const { gsap } = window;
  if (entradas || reducido || !gsap || !('IntersectionObserver' in window)) return;

  // Lo que ya quedó atrás no se anima. Lo que se pintó hace rato tampoco: parpadearía.
  const pintado = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
  const tarde = pintado !== undefined && performance.now() - pintado > 300;
  const elementos = [...document.querySelectorAll('[data-entra]')].filter((el) => {
    const caja = el.getBoundingClientRect();
    return tarde ? caja.top >= window.innerHeight : caja.bottom > 0;
  });
  if (!elementos.length) return;

  // IntersectionObserver y no ScrollTrigger: este último no dispara en scroll 0,
  // y el titular quedaría oculto hasta que la persona baje.
  try {
    entradas = new IntersectionObserver(
      (avisos, observador) => {
        const grupo = avisos.filter((a) => a.isIntersecting).map((a) => a.target);
        if (!grupo.length) return;
        grupo.forEach((el) => observador.unobserve(el));
        gsap.to(grupo, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.075,
          overwrite: true,
          clearProps: 'transform',
        });
      },
      { threshold: 0.1 },
    );
    // El estilo inline manda sobre el CSS de .con-js, así que nada depende de esa clase.
    gsap.set('[data-entra]', { opacity: 1 });
    gsap.set(elementos, { opacity: 0, y: 24 });
    elementos.forEach((el) => entradas.observe(el));
    raiz.classList.add('con-js');
  } catch (error) {
    console.warn('Textos sin animación:', error);
    mostrarTodo();
  }
}

function mostrarTodo() {
  raiz.classList.remove('con-js');
  if (!entradas) return;
  entradas.disconnect();
  entradas = null;
  const todos = document.querySelectorAll('[data-entra]');
  window.gsap?.killTweensOf(todos);
  todos.forEach((el) => {
    for (const p of ['opacity', 'transform', 'translate', 'rotate', 'scale']) {
      el.style.removeProperty(p);
    }
  });
}

/* ---------- Arranque ---------- */

function alCambiarPreferencia() {
  reducido = mqReducido.matches;
  if (reducido) {
    detenerLenis();
    mostrarTodo();
  } else {
    // Los textos ya se leyeron: no se vuelven a esconder.
    iniciarLenis();
  }
  reiniciarEscena();
}

function iniciar() {
  try {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.config({ ignoreMobileResize: true });
    }
  } catch (error) {
    console.warn(error);
  }

  medir();
  iniciarLenis();
  iniciarEntradas();
  iniciarEscena();

  document.addEventListener('click', alHacerClic);
  window.addEventListener('scroll', pedirActualizacion, { passive: true });
  window.addEventListener('resize', pedirRecalculo);
  window.addEventListener('load', pedirRecalculo);
  window.addEventListener('beforeprint', mostrarTodo);
  document.addEventListener('visibilitychange', actualizar);
  document.fonts?.ready.then(pedirRecalculo);
  // El alto también cambia sin resize, por ejemplo al mostrar el resultado del orientador.
  if ('ResizeObserver' in window) new ResizeObserver(pedirRecalculo).observe(document.body);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!escena || !corriendo || reducido || !mqPunteroFino.matches || e.pointerType === 'touch') return;
      escena.puntero(
        limitar((e.clientX / window.innerWidth) * 2 - 1, -1, 1),
        limitar((e.clientY / window.innerHeight) * 2 - 1, -1, 1),
      );
    },
    { passive: true },
  );

  mqReducido.addEventListener('change', alCambiarPreferencia);
  document.addEventListener('cambio-de-color', reiniciarEscena);
}

iniciar();
