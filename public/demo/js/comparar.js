// Solo para elegir entre las dos propuestas de color. Va en el <head>, antes de pintar.
// Enlace directo: agregar ?color=azul o ?color=verde a la dirección.
(function () {
  var raiz = document.documentElement;
  var FONDOS = { verde: '#0d2a21', azul: '#0b2747' };
  var guardado;
  try { guardado = sessionStorage.getItem('abc-color'); } catch (e) { /* sin almacenamiento */ }

  function poner(color) {
    if (!Object.hasOwn(FONDOS, color)) return;
    raiz.dataset.color = color;
    try { sessionStorage.setItem('abc-color', color); } catch (e) { /* sin almacenamiento */ }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = FONDOS[color];
    document.querySelectorAll('[data-elige]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.elige === color));
    });
  }

  poner(new URLSearchParams(location.search).get('color') || guardado);
  document.addEventListener('DOMContentLoaded', function () { poner(raiz.dataset.color); });
  document.addEventListener('click', function (e) {
    var boton = e.target.closest('[data-elige]');
    if (!boton || boton.dataset.elige === raiz.dataset.color) return;
    poner(boton.dataset.elige);
    document.dispatchEvent(new Event('cambio-de-color'));
  });
})();
