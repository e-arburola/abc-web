/* El menú del teléfono funciona sin esto; solo lo cierra al elegir una sección, al salir de él o con Escape. */
(function () {
  var menu = document.querySelector('.menu');
  if (!menu) return;
  menu.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu.open = false; });
  menu.addEventListener('focusout', function (e) { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });
  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
