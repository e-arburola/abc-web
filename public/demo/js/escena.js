// Escena 3D de abc.cr: miles de facturas que pasan de ola a libro, pilas y calma.
// Uso: const e = crearEscena(canvas, { reducido, movil }); e.irA(0..3)
// Dirección completa y no un importmap: Cloudflare precarga este archivo antes de que el
// navegador lea el importmap, y con la caché llena 'three' quedaba sin resolver.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// Colores que cambian con la propuesta. Los de luz están en lineal; `fondo` es el --fondo del CSS.
const COLORES = {
  verde: {
    fondo: '#0d2a21', tinta: '#17463a', tinta2: '#2b5c4e', sello: '#1f6b54',
    ambBajo: [0.016, 0.044, 0.030], ambAlto: [0.078, 0.128, 0.092], piso: [0.034, 0.072, 0.040],
  },
  azul: {
    fondo: '#0b2747', tinta: '#16487a', tinta2: '#2f6ea6', sello: '#1f64a0',
    ambBajo: [0.014, 0.038, 0.072], ambAlto: [0.070, 0.118, 0.180], piso: [0.026, 0.062, 0.110],
  },
};
const ANCHO = 0.707; // hoja vertical: 0.707 x 1
const PILAS = 9;

// Por etapa: cámara para pantalla ancha y para pantalla vertical, y luz.
// `corre` desplaza el encuadre (lente) sin girar la cámara; en unidades de media pantalla.
const ETAPAS = [
  { // 0 ola
    ancha:    { pos: [-5.6, 2.0, 19.5], mira: [1.9, 4.6, 0],    fov: 42, corre: [0.1, -0.20] },
    vertical: { pos: [-5.5, 3.2, 27],   mira: [4.6, 4.2, 0],    fov: 44, corre: [0, -0.58] },
    luz: [-0.62, 0.42, -0.30], sol: [-0.10, 0.02, -1], fuerza: 1.0, brillo: 0.30, niebla: 0.030,
  },
  { // 1 libro
    ancha:    { pos: [-7.0, 12.0, 17.5], mira: [0, 0, 0.2],     fov: 41, corre: [0.02, -0.14] },
    vertical: { pos: [-7, 19, 23],      mira: [0, 0, 0],        fov: 49, corre: [0, -0.48] },
    luz: [-0.80, 0.42, -0.30], sol: [-0.5, 0.02, -1], fuerza: 1.05, brillo: 0.05, niebla: 0.010,
  },
  { // 2 pilas
    ancha:    { pos: [-7.5, 7.2, 15],   mira: [0, 1.1, 0],      fov: 37, corre: [0.40, -0.1] },
    vertical: { pos: [-9, 11, 21],      mira: [0, 0.8, 0],      fov: 42, corre: [-0.04, -0.48] },
    luz: [0.78, 0.52, 0.42], sol: [0.9, 0.0, -1], fuerza: 1.1, brillo: 0.10, niebla: 0.014,
  },
  { // 3 calma
    ancha:    { pos: [0, 2.7, 14],      mira: [0.6, 2.2, 0],    fov: 44, corre: [0, 0.0] },
    vertical: { pos: [0, 3.4, 14],      mira: [1.9, 2.9, 0],    fov: 56, corre: [0, -0.22] },
    luz: [0.34, 0.30, -0.9], sol: [0.30, 0.015, -1], fuerza: 1.0, brillo: 1.0, niebla: 0.021,
  },
];

/* ---------- Azar repetible ---------- */
function azar(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- Atlas de facturas: 3 x 2 variantes, sin texto legible ---------- */
function crearAtlas(lado, color) {
  const c = document.createElement('canvas');
  c.width = c.height = lado;
  const g = c.getContext('2d');
  const W = lado / 3, H = lado / 2;
  const r = azar(77);
  const tinta = '#3d4f48', suave = '#9aa8a0', verde = color.tinta, oro = '#c08f22';

  for (let v = 0; v < 6; v++) {
    g.save();
    g.beginPath();
    g.rect((v % 3) * W, Math.floor(v / 3) * H, W, H);
    g.clip();
    g.translate((v % 3) * W, Math.floor(v / 3) * H);
    g.scale(W / 100, H / 141); // cada hoja se dibuja en 100 x 141
    g.fillStyle = ['#f6f5ef', '#f3f5f1', '#f7f3e8', '#f2f4ee', '#f6f4ec', '#eef2ec'][v];
    g.fillRect(0, 0, 100, 141);
    const barra = (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x, y, w, h); };

    // Encabezado
    if (v === 1 || v === 4) {
      barra(0, 0, 100, 21, v === 1 ? verde : color.tinta2);
      barra(10, 7, 26, 6, '#e8ece4');
      barra(66, 7, 24, 2.4, '#b9c8bf');
      barra(72, 12, 18, 2.4, '#b9c8bf');
    } else {
      barra(10, 10, v === 2 ? 11 : 15, 11, v === 2 ? oro : verde);
      barra(28, 11, 24, 3.4, tinta);
      barra(28, 17, 17, 2.2, suave);
      barra(68, 11, 22, 3, tinta);
      barra(74, 17, 16, 2.2, suave);
    }
    // Datos del receptor
    for (let i = 0; i < 3; i++) barra(10, 29 + i * 4.6, 20 + r() * 22, 2, suave);
    barra(64, 29, 26, 2, suave);
    barra(70, 33.6, 20, 2, suave);
    // Tabla
    barra(10, 47, 80, 5.5, v % 2 ? '#d9e2da' : '#e6e2d0');
    barra(12, 49, 18, 1.8, tinta);
    barra(76, 49, 12, 1.8, tinta);
    const filas = [9, 7, 10, 6, 8, 11][v];
    for (let i = 0; i < filas; i++) {
      const y = 56.5 + i * 5;
      barra(12, y, 22 + r() * 24, 1.9, '#74857c');
      if (v !== 3) barra(61, y, 6, 1.9, suave);
      const w = 8 + r() * 7;
      barra(88 - w, y, w, 1.9, tinta);
      barra(10, y + 3.3, 80, 0.35, '#d3dad3');
    }
    // Totales
    const t = 60 + filas * 5;
    barra(62, t, 11, 1.8, suave); barra(78, t, 10, 1.8, tinta);
    barra(62, t + 4.4, 9, 1.8, suave); barra(80, t + 4.4, 8, 1.8, tinta);
    barra(58, t + 9, 32, 8, v === 2 || v === 5 ? oro : verde);
    barra(61, t + 12, 9, 2, '#f3f5f1'); barra(75, t + 12, 12, 2, '#f3f5f1');
    // Sello
    if (v === 0 || v === 3 || v === 5) {
      g.save();
      g.translate(29, t + 8);
      g.rotate(-0.28);
      g.globalAlpha = 0.82;
      g.strokeStyle = g.fillStyle = v === 3 ? oro : color.sello;
      g.lineWidth = 1.6;
      if (v === 5) {
        g.strokeRect(-16, -6.5, 32, 13);
        g.fillRect(-11, -1.6, 22, 3.2);
      } else {
        g.beginPath(); g.arc(0, 0, 11, 0, 7); g.stroke();
        g.lineWidth = 0.7;
        g.beginPath(); g.arc(0, 0, 8.4, 0, 7); g.stroke();
        g.fillRect(-7, -1.5, 14, 3);
      }
      g.restore();
    }
    // Pie
    barra(10, 131, 46, 1.5, '#b7c1ba');
    barra(10, 134, 34, 1.5, '#b7c1ba');
    g.restore();
  }
  return c;
}

/* ---------- Shaders ---------- */
const COMUN = /* glsl */`
  uniform vec3 uSol, uCam;
  uniform float uBrillo;
  // FONDO, AMB_BAJO, AMB_ALTO y PISO llegan como #define según el color elegido
  const vec3 ORO = vec3(1.0, 0.60, 0.17);

  // Color del aire en una dirección: el del sitio, con sol bajo en el horizonte.
  vec3 cielo(vec3 d) {
    float s = max(dot(d, normalize(uSol)), 0.0);
    float alto = d.y > 0.0 ? d.y : -d.y * 0.6;
    float banda = exp(-alto * 13.0) * pow(s, 5.0);
    float halo = pow(s, 90.0) * exp(-alto * 7.0);
    return FONDO + ORO * uBrillo * (banda * 0.17 + halo * 0.34);
  }
  vec3 aSRGB(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }
  float grano(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }
`;

// Sombra larga que las nueve pilas proyectan sobre un punto.
const SOMBRAS = /* glsl */`
  uniform vec4 uPilas[${PILAS}]; // x, z, altura, giro
  uniform vec3 uLuz;
  uniform float uPiso;
  uniform vec2 uMedia; // medio ancho y medio largo de una pila
  float sombraPilas(vec3 p) {
    vec2 dir = normalize(uLuz.xz);
    float sube = uLuz.y / length(uLuz.xz);
    float luz = 1.0;
    for (int i = 0; i < ${PILAS}; i++) {
      vec2 o = p.xz - uPilas[i].xy;
      if (abs(o.x) < uMedia.x * 1.04 && abs(o.y) < uMedia.y * 1.04) continue;
      vec2 a = (-uMedia - o) / dir, b = (uMedia - o) / dir;
      vec2 mn = min(a, b), mx = max(a, b);
      float entra = max(mn.x, mn.y), sale = min(mx.x, mx.y);
      if (sale < 0.0) continue;
      entra = max(entra, 0.0);
      float h = uPilas[i].z - p.y - entra * sube;
      float borde = 0.05 + entra * 0.09;
      luz *= 1.0 - smoothstep(0.0, borde * 3.0, sale - entra) * smoothstep(0.0, borde * 1.5, h);
    }
    return luz;
  }
`;

const VERT = /* glsl */`
  attribute vec4 aOla;    // profundidad, avance, capa, punto donde se suelta
  attribute vec4 aLibro;  // x (-1..1 desde el lomo), fila (0..1), capa (0..1), visible
  attribute vec4 aPila;   // pila, altura (0..1), fila/columna de salida, es la de arriba
  attribute vec4 aCampo;  // x, z, variante del atlas, tono
  attribute vec4 aAzar;
  attribute vec4 aAzar2;

  uniform float uEtapa, uT, uMovil, uHoja;
  uniform vec2 uPuntero;
  uniform float uToque;
  uniform vec3 uTam; // ancho de página, fondo del libro, alto de la fila

  ${COMUN}
  ${SOMBRAS}

  varying vec2 vUv, vHoja;
  varying vec3 vN, vW;
  varying vec4 vLuz;  // oclusión, sombra, apilada, arriba
  varying vec2 vTono; // tono, realce dorado

  const float PI = 3.14159265;

  struct Hoja { vec3 p, x, y; float e, curva, ao, realce; };

  mat3 giro(vec3 k, float a) {
    float c = cos(a), s = sin(a), t = 1.0 - c;
    return mat3(t*k.x*k.x+c, t*k.x*k.y+s*k.z, t*k.x*k.z-s*k.y,
                t*k.x*k.y-s*k.z, t*k.y*k.y+c, t*k.y*k.z+s*k.x,
                t*k.x*k.z+s*k.y, t*k.y*k.z-s*k.x, t*k.z*k.z+c);
  }

  /* ---- 0: ola ---- */
  // Corte de la ola: mar plano, pared que sube y labio que cae hacia la izquierda.
  vec3 corte(float s, float z) {
    float lejos = smoothstep(4.0, -44.0, z);
    float alto = 4.7 * mix(1.0, 0.5, lejos) * mix(1.0, 0.74, smoothstep(-2.0, 11.0, z)) * (1.0 + 0.07 * sin(z * 0.33 + uT * 0.32));
    float vuelta = mix(3.95, 2.5, smoothstep(6.0, -36.0, z)) + 0.16 * sin(z * 0.5 - uT * 0.4);
    float cx = 4.6 + 1.1 * sin(z * 0.13 + uT * 0.12) - 0.02 * z;
    if (s < 0.34) {
      float q = 0.34 - s;
      float y = 0.42 * sin(q * 30.0 - uT * 0.5 + z * 0.24) * smoothstep(0.0, 0.16, q);
      return vec3(cx - q * 62.0, y - q * 2.0, z);
    }
    float a = min((s - 0.34) / 0.52, 1.0) * vuelta;
    float r = alto * mix(1.0, 0.60, pow(a / 3.95, 1.25));
    float lanza = smoothstep(1.5, 3.95, a);
    return vec3(cx + sin(a) * r * 1.12 - alto * 0.62 * lanza,
                alto - cos(a) * r + alto * 0.10 * sin(lanza * PI), z);
  }

  Hoja ola() {
    Hoja h;
    float s = fract(aOla.y + uT * 0.0075);
    float z = mix(12.0, mix(-46.0, -34.0, uMovil), pow(aOla.x, 1.3));
    float suelta = aOla.w;
    float sp = min(s, suelta);
    vec3 P = corte(sp, z);
    vec3 T = normalize(corte(sp + 0.004, z) - corte(sp - 0.004, z));
    vec3 N = vec3(-T.y, T.x, 0.0); // hacia el centro del tubo
    float d = max(s - suelta, 0.0);
    float libre = smoothstep(0.0, 0.05, d);
    float pared = smoothstep(0.34, 0.60, sp);
    float cresta = smoothstep(0.62, 0.86, sp);

    P -= N * aOla.z * mix(0.5, 1.1, pared);
    // Respiración de la superficie
    P += N * 0.16 * sin(z * 0.9 + s * 40.0 - uT * 0.9);
    // Hojas que vuelan desde la cresta
    vec3 viento = vec3(-7.0 * aAzar.x - 1.0, 9.0 * aAzar.y + 1.0, (aAzar.z - 0.45) * 16.0);
    P += T * d * 7.0 * (1.0 - d) + viento * d * (1.0 + d * 1.5);
    P += libre * 0.35 * vec3(sin(uT * 0.7 + aAzar.w * 40.0), cos(uT * 0.6 + aAzar.x * 40.0), sin(uT * 0.5 + aAzar.y * 40.0));

    vec3 X = cross(T, N);
    mat3 B = mat3(X, T, N);
    float caos = mix(0.16, 0.42, cresta) + libre * 1.1;
    vec3 eje = normalize(vec3(aAzar2.xy - 0.5, (aAzar2.z - 0.5) * 0.9) + 0.0001);
    B = B * giro(vec3(1.0, 0.0, 0.0), 0.16 + 0.22 * aAzar.w) // escama: levanta el borde
          * giro(eje, (caos * 1.9) * (0.35 + aAzar.w) + libre * (uT * 0.5 + d * 16.0) * (aAzar.z - 0.5) * 2.0);
    h.p = P; h.x = B[0]; h.y = B[1];
    h.e = (0.86 + 0.30 * aAzar.y) * mix(1.0, 1.5, uMovil) * smoothstep(0.0, 0.05, s) * smoothstep(1.0, 0.90, s);
    h.curva = (aAzar2.w - 0.35) * 1.3 + libre * 0.9 * sin(uT * 1.1 + aAzar.x * 30.0);
    // Dentro del tubo llega menos luz; las capas de atrás, aún menos
    float tubo = smoothstep(0.50, 0.78, sp) * (1.0 - libre);
    h.ao = (1.0 - 0.45 * tubo) * (1.0 - 0.55 * aOla.z * (1.0 - libre)) * mix(0.62, 1.0, max(pared, libre));
    h.realce = 0.0;
    return h;
  }

  /* ---- 1: libro ---- */
  float lomo(float u) { return 1.35 * (1.0 - exp(-u * 7.0)) * (1.0 - 0.62 * u * u); }
  Hoja libro() {
    Hoja h;
    float lado = sign(aLibro.x), u = abs(aLibro.x);
    float capa = aLibro.z;
    float y = lomo(u) - capa * mix(0.25, 0.85, smoothstep(0.0, 0.35, u));
    float dy = (lomo(u + 0.01) - lomo(max(u - 0.01, 0.0))) / (0.02 * uTam.x);
    h.p = vec3(lado * (u * uTam.x + capa * 0.22 + 0.04), y, (aLibro.y - 0.5) * uTam.y + capa * 0.10);
    h.x = vec3(1.0, dy * lado, 0.0); // sin normalizar: la hoja se estira con la pendiente y no deja huecos
    h.y = vec3(0.0, 0.0, -1.0);
    // Una línea de revisión recorre las filas
    float linea = fract(uT * 0.045) * 1.5 - 0.25;
    float pasa = exp(-pow((aLibro.y - linea) * 13.0, 2.0)) * (1.0 - step(0.01, capa));
    h.p.y += pasa * 0.14;
    h.e = uTam.z * aLibro.w;
    h.curva = 0.0;
    h.ao = (1.0 - 0.35 * capa) * mix(0.5, 1.0, smoothstep(0.0, 0.14, u));
    h.realce = pasa * 0.9;
    return h;
  }

  /* ---- 2: pilas ---- */
  Hoja pilas() {
    Hoja h;
    vec4 q = uPilas[int(aPila.x + 0.5)];
    float a = q.w + (aAzar.x - 0.5) * 0.018;
    h.p = vec3(q.x + (aAzar.y - 0.5) * 0.02, 0.01 + aPila.y * q.z, q.y + (aAzar.z - 0.5) * 0.02);
    h.x = vec3(cos(a), 0.0, -sin(a));
    h.y = vec3(-sin(a), 0.0, -cos(a));
    h.e = uHoja;
    h.curva = 0.0;
    h.ao = mix(0.62, 1.0, smoothstep(0.0, 0.7, h.p.y));
    h.realce = 0.0;
    return h;
  }

  /* ---- 3: calma ---- */
  Hoja calma() {
    Hoja h;
    float x = aCampo.x, z = aCampo.y;
    float duna = sin(x * 0.10 + z * 0.07 + uT * 0.10) + sin(x * 0.045 - z * 0.13 - uT * 0.08);
    float dx = 0.10 * cos(x * 0.10 + z * 0.07 + uT * 0.10) + 0.045 * cos(x * 0.045 - z * 0.13 - uT * 0.08);
    float brisa = pow(0.5 + 0.5 * sin(x * 0.22 - z * 0.31 - uT * 0.45 + aAzar.x * 1.2), 8.0);
    h.p = vec3(x, 0.30 * duna + 0.02 + aAzar.w * 0.05 + brisa * 0.06, z);
    float a = (aAzar.y - 0.5) * 0.16;
    vec3 X = normalize(vec3(cos(a), 0.30 * dx + (aAzar2.x - 0.5) * 0.09, sin(a)));
    vec3 Y = normalize(vec3(sin(a), (aAzar2.y - 0.4) * 0.12 + brisa * 0.07, -cos(a)));
    h.x = X; h.y = Y;
    h.e = 1.62;
    h.curva = 0.10 + 0.28 * aAzar2.w * aAzar2.w + brisa * 0.30;
    h.ao = 1.0;
    h.realce = 0.0;
    return h;
  }

  Hoja formar(int k) {
    Hoja h;
    if (k == 0) h = ola();
    else if (k == 1) h = libro();
    else if (k == 2) h = pilas();
    else h = calma();
    return h;
  }

  void main() {
    float e = clamp(uEtapa, 0.0, 3.0);
    int k = int(min(floor(e), 2.0));
    float f = e - float(k);

    // Turno de cada hoja dentro del frente que recorre la transición
    float turno;
    if (k == 0) turno = aLibro.y * 0.62 + (1.0 - aLibro.z) * 0.20 + aAzar2.x * 0.18;
    else if (k == 1) turno = aPila.y * 0.62 + aPila.x / 9.0 * 0.20 + aAzar2.x * 0.18;
    else turno = (1.0 - aPila.y) * 0.66 + (1.0 - aPila.x / 9.0) * 0.18 + aAzar2.x * 0.16;
    float dura = 0.36;
    float p = clamp((f * (1.0 + dura) - turno) / dura, 0.0, 1.0);
    float m = p * p * p * (p * (p * 6.0 - 15.0) + 10.0);
    float vuelo = sin(PI * m);

    Hoja h = Hoja(vec3(0.0), vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), 0.0, 0.0, 1.0, 0.0);
    if (p <= 0.0) h = formar(k);
    else if (p >= 1.0) h = formar(k + 1);
    else {
      Hoja a = formar(k), b = formar(k + 1);
      h.p = mix(a.p, b.p, m);
      float lejos = length(b.p - a.p);
      // Arco: sube y se abre de lado, distinto para cada hoja
      float sube = k == 0 ? 1.6 : (k == 1 ? 1.5 : 2.6);
      h.p += vuelo * vec3((aAzar.x - 0.5) * 2.6, sube * (0.5 + aAzar.y) + lejos * 0.07, (aAzar.z - 0.5) * 2.6);
      h.p.xz += vuelo * lejos * 0.10 * vec2(-(b.p - a.p).z, (b.p - a.p).x) / max(lejos, 0.01) * (aAzar.w > 0.5 ? 1.0 : 0.4);
      vec3 x = mix(a.x, b.x, m) + 0.02 * b.y * vuelo;
      vec3 y = mix(a.y, b.y, m) + 0.02 * vec3(0.3, 1.0, 0.2) * vuelo;
      x = normalize(x);
      y = normalize(y - x * dot(x, y));
      float vueltas = (aAzar.w > 0.5 ? 1.0 : -1.0) * (aAzar2.z > 0.7 ? 2.0 : 1.0);
      vec3 eje = normalize(vec3(1.0, (aAzar2.y - 0.5) * 1.4, (aAzar2.w - 0.5) * 0.6));
      mat3 B = mat3(x, y, cross(x, y)) * giro(eje, 2.0 * PI * vueltas * m);
      h.x = B[0]; h.y = B[1];
      h.e = mix(a.e, b.e, m);
      h.curva = mix(a.curva, b.curva, m) + vuelo * (0.5 + 0.9 * aAzar2.w) * sin(m * 9.0 + aAzar.x * 6.0);
      h.ao = mix(mix(a.ao, b.ao, m), mix(0.45, 1.0, aAzar.y), vuelo * 0.8);
      h.realce = mix(a.realce, b.realce, m);
    }
    vec3 N = normalize(cross(h.x, h.y));

    // El puntero levanta las hojas cercanas
    vec4 c0 = projectionMatrix * viewMatrix * vec4(h.p, 1.0);
    vec2 dp = (c0.xy / max(c0.w, 0.1) - uPuntero) * vec2(1.5, 1.0);
    float toque = exp(-dot(dp, dp) * 11.0) * uToque * step(0.1, c0.w);
    float fuerza = e < 1.0 ? mix(0.9, 0.3, e) : (e < 2.0 ? mix(0.3, 0.0, e - 1.0) : mix(0.0, 0.22, e - 2.0));
    h.p += N * toque * fuerza;
    h.curva += toque * fuerza * 0.9;

    // Una hoja pegada a la cámara taparía todo
    h.e *= smoothstep(2.5, 7.5, distance(h.p, uCam));

    // Doblez cilíndrico en diagonal leve, con su normal exacta
    vec2 l = position.xy; // x: +-0.3535, y: +-0.5
    float diag = (aAzar2.x - 0.5) * 0.9;
    vec2 dir = vec2(sin(diag), cos(diag));
    float d = dot(l, dir), cu = h.curva;
    float ang = d * cu;
    float av = abs(cu) < 0.001 ? d : sin(ang) / cu;
    float al = abs(cu) < 0.001 ? 0.0 : (1.0 - cos(ang)) / cu;
    vec2 q = l + dir * (av - d);
    vec3 nl = vec3(-dir * sin(ang), cos(ang));
    vec3 w = h.p + (h.x * q.x + h.y * q.y + N * al) * h.e;

    vN = h.x * nl.x + h.y * nl.y + N * nl.z;
    vW = w;
    vHoja = uv;
    float va = aCampo.z;
    vec2 celda = vec2(mod(va, 3.0), floor(va / 3.0));
    vUv = (celda + mix(vec2(0.006), vec2(0.994), vec2(uv.x, 1.0 - uv.y))) / vec2(3.0, 2.0);
    vUv.y = 1.0 - vUv.y;
    float enPila = k == 1 ? smoothstep(0.9, 1.0, p) : (k == 2 ? 1.0 - smoothstep(0.0, 0.05, p) : 0.0);
    float sombra = enPila > 0.0 && uPiso > 0.01 ? mix(1.0, sombraPilas(w), enPila * uPiso) : 1.0;
    vLuz = vec4(h.ao, sombra, enPila, aPila.w);
    vTono = vec2(aCampo.w, h.realce);
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }
`;

const FRAG = /* glsl */`
  precision highp float;
  uniform sampler2D uAtlas;
  uniform vec3 uLuz;
  uniform float uFuerza, uNiebla;
  ${COMUN}
  varying vec2 vUv, vHoja;
  varying vec3 vN, vW;
  varying vec4 vLuz;
  varying vec2 vTono;

  void main() {
    vec3 V = normalize(uCam - vW);
    vec3 N = normalize(vN);
    vec3 L = normalize(uLuz);
    vec3 tinta = texture2D(uAtlas, vUv).rgb;
    vec3 papel = vec3(0.90, 0.895, 0.85);
    // Reverso: papel liso con la tinta apenas insinuada
    if (!gl_FrontFacing) { N = -N; tinta = mix(papel, tinta, 0.16); }
    tinta *= vTono.x;

    // Costado de una pila: se ven los cantos, no la cara
    float canto = vLuz.z * (1.0 - vLuz.w);
    float borde = abs(vHoja.y - 0.5) * 1.414 > abs(vHoja.x - 0.5) * 1.0 + 0.2 ? 1.0 : 0.0;
    tinta = mix(tinta, papel * vTono.x * vTono.x, canto);
    vec3 cara = borde > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(-1.0, 0.0, 0.0);
    N = normalize(mix(N, cara, canto * 0.94));

    float nl = dot(N, L);
    float directa = smoothstep(-0.08, 1.0, nl) * vLuz.y;
    float detras = max(-nl, 0.0) * (1.0 - vLuz.z);           // luz que atraviesa el papel
    float nv = abs(dot(N, V));
    float filo = pow(1.0 - nv, 3.0) * (1.0 - vLuz.z);
    float contra = pow(max(dot(-V, L), 0.0), 3.0);            // mirando hacia el sol
    vec3 R = reflect(-L, N);
    float seda = pow(max(dot(R, V), 0.0), 14.0) * vLuz.y * (1.0 - vLuz.z);

    vec3 sol = vec3(1.0, 0.845, 0.62) * uFuerza;
    vec3 amb = mix(AMB_BAJO, AMB_ALTO, N.y * 0.5 + 0.5);
    float ao = vLuz.x;
    vec3 c = tinta * (amb * ao + sol * directa * 1.38 * mix(ao, 1.0, 0.25));
    c += tinta * tinta * vec3(1.0, 0.70, 0.34) * uFuerza * detras * 0.72 * mix(ao, 1.0, 0.4);
    c += ORO * uFuerza * ao * (filo * (0.07 + 0.35 * contra) + seda * 0.34);
    c += ORO * vTono.y * tinta * 0.55;

    // Hombro suave: el papel blanco nunca se quema
    c = c / (1.0 + c * 0.34);

    float dist = distance(vW, uCam);
    float n = 1.0 - exp(-pow(dist * uNiebla, 1.7));
    c = mix(c, cielo(-V), n);
    gl_FragColor = vec4(aSRGB(c) + grano(gl_FragCoord.xy) / 255.0, 1.0);
  }
`;

const VERT_CIELO = /* glsl */`
  uniform mat4 uInversa;
  varying vec3 vLejos;
  void main() {
    vec4 p = uInversa * vec4(position.xy, 1.0, 1.0);
    vLejos = p.xyz / p.w;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;
const FRAG_CIELO = /* glsl */`
  precision highp float;
  ${COMUN}
  varying vec3 vLejos;
  void main() {
    vec3 c = cielo(normalize(vLejos - uCam));
    gl_FragColor = vec4(aSRGB(c) + grano(gl_FragCoord.xy) / 255.0, 1.0);
  }
`;

const VERT_PISO = /* glsl */`
  varying vec3 vW;
  void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`;
const FRAG_PISO = /* glsl */`
  precision highp float;
  ${COMUN}
  ${SOMBRAS}
  uniform float uMesa;
  varying vec3 vW;
  void main() {
    float luz = mix(1.0, sombraPilas(vW), uPiso);
    float cerca = 0.0; // contacto al pie de cada pila
    for (int i = 0; i < ${PILAS}; i++) {
      vec2 o = max(abs(vW.xz - uPilas[i].xy) - uMedia, 0.0);
      cerca = max(cerca, exp(-length(o) * 3.2));
    }
    cerca *= uPiso;
    // Libro abierto: una caja baja, con sombra más difusa
    vec2 od = vW.xz - 0.5 * normalize(uLuz.xz) * -1.6;
    vec2 ol = max(abs(od) - vec2(8.2, 5.5), 0.0);
    luz *= 1.0 - (1.0 - smoothstep(0.0, 1.3, length(ol))) * (uMesa - uPiso) * 0.85;
    vec3 c = FONDO * 0.45 + PISO * luz;
    c *= 1.0 - 0.6 * cerca;
    float lejos = smoothstep(3.0, mix(17.0, 13.0, uPiso), length((vW.xz - vec2(1.0, 0.0)) * vec2(0.85, 1.0)));
    c = mix(c, cielo(normalize(vW - uCam)), lejos);
    gl_FragColor = vec4(aSRGB(c) + grano(gl_FragCoord.xy) / 255.0, uMesa);
  }
`;

/* ---------- Datos de cada hoja ---------- */
function crearHojas(total, movil) {
  const r = azar(2027);
  const geo = new THREE.InstancedBufferGeometry();
  const plano = new THREE.PlaneGeometry(ANCHO, 1, movil ? 2 : 3, movil ? 5 : 7);
  geo.index = plano.index;
  geo.setAttribute('position', plano.attributes.position);
  geo.setAttribute('uv', plano.attributes.uv);
  geo.instanceCount = total;

  const nombres = ['aOla', 'aLibro', 'aPila', 'aCampo', 'aAzar', 'aAzar2'];
  const A = Object.fromEntries(nombres.map((n) => [n, new Float32Array(total * 4)]));

  // Libro: dos páginas de columnas x filas, y varias capas de grosor
  const cols = movil ? 11 : 16, filas = movil ? 12 : 17;
  const celdas = cols * 2 * filas;
  const capas = Math.floor(total / celdas);

  // Pilas: cada una recibe más o menos hojas
  const altos = [1.95, 2.65, 2.15, 1.45, 2.2, 1.7, 1.0, 1.55, 1.2];
  const suma = altos.reduce((a, b) => a + b, 0);

  const orden = [];
  for (let i = 0; i < total; i++) {
    const j = i * 4;
    const capa = Math.floor(i / celdas), celda = i % celdas;
    const fila = Math.floor(celda / (cols * 2)), col = celda % (cols * 2);
    const visible = capa < capas ? 1 : 0;
    const u = ((col % cols) + 0.5) / cols;
    const x = col < cols ? -(1 - u) : u;
    A.aLibro.set([x, (fila + 0.5) / filas, capas > 1 ? Math.min(capa / (capas - 1), 1) : 0, visible], j);

    const fondo = (fila + r()) / filas;
    const suelta = 0.70 + 0.16 * Math.pow(r(), 0.3);
    A.aOla.set([1 - fondo, r(), Math.pow(r(), 1.6), suelta], j);
    A.aAzar.set([r(), r(), r(), r()], j);
    A.aAzar2.set([r(), r(), r(), r()], j);
    // Clave para repartir en pilas: zona del libro más cercana
    const zx = Math.min(2, Math.floor((x + 1) * 1.5)), zz = Math.min(2, Math.floor((fila / filas) * 3));
    orden.push({ i, clave: zz * 3 + zx + r() * 0.9 });
  }
  orden.sort((a, b) => a.clave - b.clave);
  let n = 0;
  altos.forEach((h, k) => {
    const fin = k === PILAS - 1 ? total : Math.round(n + (total * h) / suma);
    const lote = orden.slice(n, fin);
    lote.forEach((o) => { o.azar = r(); });
    lote.sort((a, b) => a.azar - b.azar);
    lote.forEach((o, q) => {
      A.aPila.set([k, q / (lote.length - 1), r(), q === lote.length - 1 ? 1 : 0], o.i * 4);
      o.k = k; o.h = q / (lote.length - 1);
    });
    n = fin;
  });

  // Campo: retícula que se ensancha hacia el horizonte; lo alto de cada pila va más lejos
  const paso = { x: 1.25, z: 1.74 };
  const lugares = [];
  for (let f = 0; lugares.length < total; f++) {
    const z = 9.5 - f * paso.z;
    const medio = (movil ? 3.2 : 9) + (14 - z) * (movil ? 0.36 : 0.66);
    const c = Math.ceil(medio / paso.x);
    for (let q = -c; q <= c && lugares.length < total; q++) lugares.push([(q + (f % 2) * 0.5) * paso.x, z]);
  }
  orden.sort((a, b) => a.h + a.azar * 0.25 - (b.h + b.azar * 0.25));
  orden.forEach((o, q) => {
    const [x, z] = lugares[q];
    const tono = 0.90 + 0.10 * r();
    A.aCampo.set([x + (r() - 0.5) * 0.10, z + (r() - 0.5) * 0.12, Math.floor(r() * 6), tono], o.i * 4);
  });

  for (const k of nombres) geo.setAttribute(k, new THREE.InstancedBufferAttribute(A[k], 4));

  const fichas = altos.map((h, k) => {
    const cx = k % 3, cz = Math.floor(k / 3);
    return new THREE.Vector4((cx - 1) * 2.55, (cz - 1) * 3.15, h, 0);
  });
  const pagina = 8.4, fondoLibro = 11.6;
  const alto = Math.min(pagina / cols / ANCHO, fondoLibro / filas) * 0.955;
  return { geo, fichas, tam: new THREE.Vector3(pagina, fondoLibro, alto) };
}

/* ---------- Escena ---------- */
export function crearEscena(canvas, { reducido = false, movil = false, color = 'verde' } = {}) {
  const tono = COLORES[color] ?? COLORES.verde;
  const contexto = canvas.getContext('webgl2', {
    alpha: false, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance',
  });
  if (!contexto) throw new Error('WebGL2 no está disponible');

  const renderer = new THREE.WebGLRenderer({ canvas, context: contexto, antialias: true });
  renderer.setClearColor(tono.fondo, 1);
  renderer.autoClear = true;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(40, 1, 0.5, 260);

  const atlas = new THREE.CanvasTexture(crearAtlas(movil ? 1024 : 2048, tono));
  atlas.colorSpace = THREE.SRGBColorSpace;
  atlas.generateMipmaps = true;
  atlas.minFilter = THREE.LinearMipmapLinearFilter;
  atlas.magFilter = THREE.LinearFilter;
  atlas.anisotropy = Math.min(movil ? 4 : 8, renderer.capabilities.getMaxAnisotropy());

  const { geo, fichas, tam } = crearHojas(movil ? 2200 : 6000, movil);
  const ESCALA_PILA = 2.36;
  const U = {
    uEtapa: { value: 0 }, uMovil: { value: movil ? 1 : 0 }, uT: { value: 20 },
    uPuntero: { value: new THREE.Vector2(0, 0) }, uToque: { value: 0 },
    uTam: { value: tam }, uHoja: { value: ESCALA_PILA },
    uPilas: { value: fichas }, uPiso: { value: 0 }, uMesa: { value: 0 },
    uMedia: { value: new THREE.Vector2(ANCHO, 1).multiplyScalar(ESCALA_PILA / 2) },
    uLuz: { value: new THREE.Vector3() }, uSol: { value: new THREE.Vector3() },
    uCam: { value: new THREE.Vector3() }, uFuerza: { value: 1 }, uBrillo: { value: 0 },
    uNiebla: { value: 0.02 }, uAtlas: { value: atlas }, uInversa: { value: new THREE.Matrix4() },
  };

  const glsl = (c) => `vec3(${c.map((n) => n.toFixed(5)).join(', ')})`;
  const defines = {
    FONDO: glsl(new THREE.Color(tono.fondo).toArray()), // three lo entrega en lineal
    AMB_BAJO: glsl(tono.ambBajo), AMB_ALTO: glsl(tono.ambAlto), PISO: glsl(tono.piso),
  };
  const material = (v, f, extra) => new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: U, defines: { ...defines }, ...extra });
  const matHojas = material(VERT, FRAG, { side: THREE.DoubleSide });
  const matCielo = material(VERT_CIELO, FRAG_CIELO, { depthTest: false, depthWrite: false });
  const matPiso = material(VERT_PISO, FRAG_PISO, { transparent: true, depthWrite: false, depthTest: false });

  const hojas = new THREE.Mesh(geo, matHojas);
  const triangulo = new THREE.BufferGeometry();
  triangulo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const cielo = new THREE.Mesh(triangulo, matCielo);
  const geoPiso = new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2);
  const piso = new THREE.Mesh(geoPiso, matPiso);
  // El piso es transparente y three lo pintaría al final: se fuerza el orden con un grupo por capa
  for (const m of [hojas, cielo, piso]) { m.frustumCulled = false; escena.add(m); }
  matHojas.transparent = matCielo.transparent = true; // misma lista que el piso, para que mande renderOrder
  matHojas.blending = matCielo.blending = THREE.NoBlending;
  cielo.renderOrder = 0; piso.renderOrder = 1; hojas.renderOrder = 2;

  let destino = 0, actual = 0, primera = true;
  let tiempo = 20, previo = 0, cuadro = 0;
  let corriendo = false, pausada = false, perdida = false, muerta = false;
  const punteroMeta = new THREE.Vector2(), punteroReal = new THREE.Vector2();
  let toqueMeta = 0;
  let ancho = 0, alto = 0;
  const TOPE = movil ? 1.5 : 2;
  let calidad = 1, lentos = 0, medidos = 0, salto = 1, turno = 0;

  const v3 = (a, b, t, out) => out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  const mezcla = (a, b, t) => a + (b - a) * t;
  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), m1 = new THREE.Vector3(), m2 = new THREE.Vector3();

  function encuadrar() {
    const e = Math.min(3, Math.max(0, actual));
    const k = Math.min(2, Math.floor(e));
    const f = suave(0, 1, e - k);
    const A = ETAPAS[k], B = ETAPAS[k + 1];
    const aspecto = ancho / alto;
    const h = suave(0.75, 1.2, aspecto); // 0 vertical, 1 ancha

    v3(A.vertical.pos, B.vertical.pos, f, p1); v3(A.ancha.pos, B.ancha.pos, f, p2);
    v3(A.vertical.mira, B.vertical.mira, f, m1); v3(A.ancha.mira, B.ancha.mira, f, m2);
    p1.lerp(p2, h); m1.lerp(m2, h);
    p1.y += Math.sin(Math.PI * f) * 0.9; // la cámara también hace un arco
    p1.x += punteroReal.x * 0.45;
    p1.y += punteroReal.y * 0.22;
    camara.position.copy(p1);
    camara.lookAt(m1);

    let fov = mezcla(mezcla(A.vertical.fov, B.vertical.fov, f), mezcla(A.ancha.fov, B.ancha.fov, f), h);
    // Entre cuadrada y 16:10 se abre el ángulo para no cortar los lados
    if (h > 0 && aspecto < 1.6) {
      const abre = 1 + (1.6 / aspecto - 1) * 0.7 * h;
      fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov / 2)) * abre));
    }
    camara.fov = fov;
    camara.aspect = aspecto;
    camara.updateProjectionMatrix();
    const cx = mezcla(mezcla(A.vertical.corre[0], B.vertical.corre[0], f), mezcla(A.ancha.corre[0], B.ancha.corre[0], f), h);
    const cy = mezcla(mezcla(A.vertical.corre[1], B.vertical.corre[1], f), mezcla(A.ancha.corre[1], B.ancha.corre[1], f), h);
    camara.projectionMatrix.elements[8] = -cx;
    camara.projectionMatrix.elements[9] = -cy;
    camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();
    camara.updateMatrixWorld();

    U.uInversa.value.copy(camara.matrixWorld).multiply(camara.projectionMatrixInverse);
    U.uCam.value.copy(camara.position);
    v3(A.luz, B.luz, f, U.uLuz.value).normalize();
    v3(A.sol, B.sol, f, U.uSol.value).normalize();
    U.uFuerza.value = mezcla(A.fuerza, B.fuerza, f);
    U.uBrillo.value = mezcla(A.brillo, B.brillo, f);
    U.uNiebla.value = mezcla(A.niebla, B.niebla, f) * mezcla(0.78, 1, h); // en vertical la cámara está más lejos
    U.uEtapa.value = e;
    U.uT.value = tiempo;
    U.uPiso.value = suave(1.45, 1.95, e) * (1 - suave(2.35, 2.8, e));
    U.uMesa.value = Math.max(U.uPiso.value, suave(0.6, 1, e) * (1 - suave(2.35, 2.8, e)));
    piso.visible = U.uMesa.value > 0.005;
    U.uPuntero.value.copy(punteroReal);
  }

  function dibujar() {
    if (perdida || muerta || !ancho || !alto) return;
    encuadrar();
    renderer.render(escena, camara);
  }

  function medir() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    const pr = Math.min(window.devicePixelRatio || 1, TOPE) * calidad;
    if (w === ancho && h === alto && pr === renderer.getPixelRatio()) return false;
    ancho = w; alto = h;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    return true;
  }

  // Si los cuadros tardan, baja la resolución; en último caso dibuja uno de cada dos.
  function vigilar(ms) {
    if (ms > 250) return; // pestaña dormida u otra pausa ajena
    medidos++;
    if (ms > 24) lentos++;
    if (medidos < 50) return;
    if (lentos > 28) {
      if (calidad > 0.5) { calidad = Math.max(0.5, calidad * 0.8); medir(); }
      else salto = 2;
    }
    medidos = lentos = 0;
  }

  function paso(ahora) {
    if (!corriendo) return;
    cuadro = requestAnimationFrame(paso);
    const ms = previo ? ahora - previo : 16;
    if (salto > 1 && ++turno % salto) return;
    previo = ahora;
    if (salto === 1) vigilar(ms);
    const dt = Math.min(ms / 1000, 0.1);
    tiempo += dt;
    const k = 1 - Math.exp(-dt * 5.5);
    actual += (destino - actual) * k;
    if (Math.abs(destino - actual) < 0.0004) actual = destino;
    punteroReal.lerp(punteroMeta, 1 - Math.exp(-dt * 4));
    U.uToque.value += (toqueMeta - U.uToque.value) * (1 - Math.exp(-dt * 3));
    dibujar();
  }

  function arrancar() {
    if (corriendo || reducido || pausada || perdida || muerta) return;
    corriendo = true; previo = 0; medidos = lentos = 0;
    cuadro = requestAnimationFrame(paso);
  }
  function parar() { corriendo = false; cancelAnimationFrame(cuadro); }

  const alCambiar = () => { if (!muerta && medir()) dibujar(); };
  const observador = new ResizeObserver(alCambiar);
  observador.observe(canvas);
  window.addEventListener('resize', alCambiar);

  const alPerder = (ev) => { ev.preventDefault(); perdida = true; parar(); };
  const alVolver = () => { perdida = false; dibujar(); arrancar(); };
  canvas.addEventListener('webglcontextlost', alPerder);
  canvas.addEventListener('webglcontextrestored', alVolver);

  medir();
  dibujar();
  arrancar();

  return {
    irA(etapa) {
      const e = Math.min(3, Math.max(0, Number(etapa) || 0));
      if (reducido) {
        if (e === actual && !primera) return;
        primera = false; destino = actual = e; dibujar();
        return;
      }
      destino = e;
      // La primera orden coloca la escena sin recorrido (página abierta a media altura)
      if (primera) { primera = false; actual = e; dibujar(); }
    },
    puntero(x, y) {
      if (reducido) return;
      // y llega como en el DOM (-1 arriba, 1 abajo) y aquí se invierte
      punteroMeta.set(Math.min(1, Math.max(-1, x)), -Math.min(1, Math.max(-1, y)));
      toqueMeta = 1;
    },
    pausar() { pausada = true; parar(); },
    seguir() { pausada = false; arrancar(); },
    destruir() {
      if (muerta) return;
      parar(); muerta = true;
      observador.disconnect();
      window.removeEventListener('resize', alCambiar);
      canvas.removeEventListener('webglcontextlost', alPerder);
      canvas.removeEventListener('webglcontextrestored', alVolver);
      geo.dispose(); triangulo.dispose(); geoPiso.dispose();
      matHojas.dispose(); matCielo.dispose(); matPiso.dispose();
      atlas.dispose(); renderer.dispose();
      renderer.forceContextLoss(); // libera la memoria gráfica ya, sin esperar al navegador
    },
  };
}
